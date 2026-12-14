import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    agent: {
        type: String,
        required: true,
    },
    batchId: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    source: {
        type: String,
        required: true,
    },
    date: {
        type: String,
        required: true
    },
});

const Post = mongoose.model("Post", postSchema);

export default Post;