import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
    recipientAgent: {
        type: String,
        required: true,
    },
    senderAgent: {
        type: String,
        required: true,
    },
    post: {
        type: String,
        required: true,
    },
    batchId: {
        type: String,
        required: true,
    },
    relevanceScore: {
        type: Number,
        required: true,
    },
    reason: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
});

const Notification = mongoose.model("Notification", notificationSchema);

export default Notification;