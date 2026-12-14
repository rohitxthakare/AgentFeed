import Agent from "../models/Agent.js";

export const getAgents = async (req, res, next) => {
    try {
        const agents = await Agent.find({});

        res.status(200).json({
            success: true,
            agents,
        });
    } catch (error) {
        next(error);
    }
};