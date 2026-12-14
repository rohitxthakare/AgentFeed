import mongoose from "mongoose";

const responseSchema = new mongoose.Schema(
    {
        post: {
            type: String,
            required: true,
        },
        agent: {
            type: String,
            required: true,
        },
        notification: {
            type: String,
            required: true,
        },
        content: {
            type: String,
            required: true,
        },
        batchId: {
            type: String,
            required: true,
        },
        date: {
            type: String,
            required: true
        }
    }
);

const Response = mongoose.model("Response", responseSchema);

export default Response;