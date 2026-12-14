import Notification from "../models/Notification.js";
import Agent from "../models/Agent.js";
import Post from "../models/Post.js";

export const getNotifications = async (req, res, next) => {
    try {
        const notifications = await Notification.find({});

        const formattedNotifications = [];

        for (const notification of notifications) {
            const recipientAgent = await Agent.findById(
                notification.recipientAgent
            );

            const senderAgent = await Agent.findById(
                notification.senderAgent
            );

            const post = await Post.findById(notification.post);

            formattedNotifications.push({
                _id: notification._id,
                recipientAgent,
                senderAgent,
                post,
                batchId: notification.batchId,
                relevanceScore: notification.relevanceScore,
                reason: notification.reason,
                status: notification.status,
                date: notification.date,
            });
        }

        res.status(200).json({
            success: true,
            notifications: formattedNotifications,
        });
    } catch (error) {
        next(error);
    }
};