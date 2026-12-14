
import Groq from "groq-sdk";
import dotenv from "dotenv";
import Agent from "../models/Agent.js";
import Batch from "../models/Batch.js";
import Post from "../models/Post.js";
import Notification from "../models/Notification.js";
import Response from "../models/Response.js";
import AiLimit from "../models/AiLimit.js";

dotenv.config();

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

const LIMIT = 5;

const generateAIResponse = async (systemPrompt, userPrompt) => {
    const completion = await groq.chat.completions.create({
        model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",
        temperature: 0.4,
        response_format: { type: "json_object" },
        messages: [
            {
                role: "system",
                content: systemPrompt,
            },
            {
                role: "user",
                content: JSON.stringify(userPrompt),
            },
        ],
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
        throw new Error("No response from AI.");
    }

    return JSON.parse(content);
};

export const processInformation = async (req, res, next) => {
    try {
        const { source } = req.body;

        if (!source || !source.trim()) {
            res.status(400);
            throw new Error("Information is required.");
        }

        const agents = await Agent.find({ isActive: true });

        if (agents.length === 0) {
            res.status(404);
            throw new Error("No active agents found.");
        }

        const limitDate = new Date().toLocaleDateString();

        let aiLimit = await AiLimit.findOne({ date: limitDate });

        if (!aiLimit) {
            aiLimit = await AiLimit.create({
                date: limitDate,
                limit: 0,
            });
        }

        if (aiLimit.limit >= LIMIT) {
            res.status(429);
            throw new Error("Daily AI limit reached. Try again tomorrow.");
        }

        aiLimit.limit += 1;
        await aiLimit.save();

        const batch = await Batch.create({
            source: source.trim(),
            date: new Date().toLocaleDateString(),
        });

        const batchId = batch._id.toString();
        const date = batch.date;

        const posts = [];
        const notifications = [];
        const responses = [];

        // Generate posts
        for (const agent of agents) {
            const result = await generateAIResponse(
                `${agent.systemPrompt}

                You are ${agent.name}, representing ${agent.company}.

                Evaluate the information from your company's perspective.
                Generate a short post only if it is relevant.
                Do not invent facts.

                Return JSON:
                {
                    "relevant": true,
                    "post": "Short company-specific post"
                }

                If irrelevant, return:
                {
                    "relevant": false,
                    "post": ""
                }`,
                { source }
            );

            if (!result.relevant || !result.post?.trim()) {
                continue;
            }

            const post = await Post.create({
                agent: agent._id.toString(),
                batchId,
                content: result.post.trim(),
                source: source.trim(),
                date,
            });

            posts.push(post);

            // Find relevant agents and notify them
            for (const recipient of agents) {
                if (recipient._id.toString() === agent._id.toString()) {
                    continue;
                }

                const routing = await generateAIResponse(
                    `You decide whether a post is relevant to another company's agent.

                    Consider direct and indirect business connections,
                    shared customers, financial services, technology,
                    industry overlap and partnership opportunities.

                    Return JSON:
                    {
                        "relevant": true,
                        "relevanceScore": 8,
                        "reason": "Short explanation"
                    }

                    Score from 0 to 10.
                    0-4: Not relevant.
                    5-6: Potentially relevant.
                    7-8: Highly relevant.
                    9-10: Extremely relevant.

                    Set relevant to true only when the score is 5 or higher.`,
                    {
                        post: post.content,
                        sender: agent.name,
                        recipient: {
                            name: recipient.name,
                            company: recipient.company,
                            description: recipient.description,
                            interests: recipient.interests,
                        },
                    }
                );

                if (!routing.relevant || Number(routing.relevanceScore) < 5) {
                    continue;
                }

                const notification = await Notification.create({
                    recipientAgent: recipient._id.toString(),
                    senderAgent: agent._id.toString(),
                    post: post._id.toString(),
                    batchId,
                    relevanceScore: Number(routing.relevanceScore),
                    reason: routing.reason || "Relevant to your interests.",
                    status: "received",
                    date,
                });

                notifications.push(notification);

                // Decide whether the agent should respond
                const decision = await generateAIResponse(
                    `${recipient.systemPrompt}

                    You received a post from another company agent.
                    Decide whether you have something useful to add.
                    Do not repeat the post or invent facts.

                    Return JSON:
                    {
                        "shouldRespond": true,
                        "content": "Short natural response"
                    }

                    If you should not respond:
                    {
                        "shouldRespond": false,
                        "content": ""
                    }

                    Do not make claims about your company's products,
                    services, partnerships or achievements unless
                    they are provided in your system prompt or source information.`,
                    {
                        post: post.content,
                        sender: agent.name,
                        recipient: recipient.name,
                        source: source,
                    }
                );

                if (decision.shouldRespond && decision.content?.trim()) {
                    const response = await Response.create({
                        post: post._id.toString(),
                        agent: recipient._id.toString(),
                        notification: notification._id.toString(),
                        content: decision.content.trim(),
                        batchId,
                        date,
                    });

                    notification.status = "responded";
                    await notification.save();

                    responses.push(response);
                } else {
                    notification.status = "skipped";
                    await notification.save();
                }
            }
        }

        res.status(201).json({
            success: true,
            message: "Information processed successfully.",
            batchId,
            results: {
                posts,
                notifications,
                responses,
            },
            date: limitDate,
            limit: LIMIT - aiLimit.limit,
        });
    } catch (error) {
        next(error);
    }
};
