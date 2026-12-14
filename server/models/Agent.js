import mongoose from "mongoose";

const agentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        company: {
            type: String,
            required: true,
            unique: true,
        },
        category: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        interests: {
            type: [String],
            required: true,
        },
        systemPrompt: {
            type: String,
            required: true,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    }
);

const Agent = mongoose.model("Agent", agentSchema);

export default Agent;