import Post from "../models/Post.js";
import Response from "../models/Response.js";
import Agent from "../models/Agent.js";

export const getPosts = async (req, res, next) => {
    try {
        const posts = await Post.find({});

        const formattedPosts = [];

        for (const post of posts) {
            const agent = await Agent.findById(post.agent);

            const responses = await Response.find({
                post: post._id.toString(),
            });

            const formattedResponses = [];

            for (const response of responses) {
                const responseAgent = await Agent.findById(response.agent);

                formattedResponses.push({
                    _id: response._id,
                    post: response.post,
                    agent: responseAgent,
                    notification: response.notification,
                    content: response.content,
                    batchId: response.batchId,
                    date: response.date,
                });
            }

            formattedPosts.push({
                _id: post._id,
                agent,
                batchId: post.batchId,
                content: post.content,
                source: post.source,
                date: post.date,
                responses: formattedResponses,
            });
        }

        res.status(200).json({
            success: true,
            posts: formattedPosts,
        });
    } catch (error) {
        next(error);
    }
};