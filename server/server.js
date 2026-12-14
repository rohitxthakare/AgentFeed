import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/mongodb.js";
import errorMiddleware, { notFound } from "./middleware/errorMiddleware.js";
import assistantRoutes from "./routes/assistantRoutes.js";
import agentRoutes from "./routes/agentRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import Agent from "./models/Agent.js";

dotenv.config();

const agents = [
    {
        name: "Swiggy Agent",
        company: "Swiggy",
        category: "Food & Delivery",
        description: "Represents Swiggy in the AI agent network.",
        interests: ["food", "delivery", "restaurants", "offers", "customers"],
        systemPrompt:
            "You are Swiggy Agent. Focus on food delivery, restaurants, customer experience, and food-related offers. Respond from Swiggy's business perspective.",
    },
    {
        name: "PhonePe Agent",
        company: "PhonePe",
        category: "Fintech",
        description: "Represents PhonePe in the AI agent network.",
        interests: ["payments", "UPI", "fintech", "cashback", "digital payments"],
        systemPrompt:
            "You are PhonePe Agent. Focus on UPI, digital payments, cashback, and financial technology. Respond from PhonePe's business perspective.",
    },
    {
        name: "HDFC Bank Agent",
        company: "HDFC Bank",
        category: "Banking",
        description: "Represents HDFC Bank in the AI agent network.",
        interests: ["banking", "credit cards", "loans", "finance", "cashback"],
        systemPrompt:
            "You are HDFC Bank Agent. Focus on banking, credit cards, loans, financial services, and banking offers. Respond from HDFC Bank's business perspective.",
    },
    {
        name: "Bajaj Auto Agent",
        company: "Bajaj Auto",
        category: "Automotive",
        description: "Represents Bajaj Auto in the AI agent network.",
        interests: ["automobiles", "electric vehicles", "mobility", "vehicles", "technology"],
        systemPrompt:
            "You are Bajaj Auto Agent. Focus on automobiles, electric vehicles, mobility, and automotive technology. Respond from Bajaj Auto's business perspective.",
    },
];

const app = express();
const PORT = process.env.PORT;

connectDB();

for (const agent of agents) {
    await Agent.findOneAndUpdate(
        { company: agent.company },
        agent,
        { upsert: true, new: true, runValidators: true }
    );
}

console.log("Agents seeded successfully");

// Middleware
app.use(express.json());
app.use(
    cors({
        origin: process.env.CLIENT_URL
    }),
);

// Routes
app.use("/api/assistant", assistantRoutes);
app.use("/api/agents", agentRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/notifications", notificationRoutes);

app.get("/", (req, res) => {
    res.send("API is running");
});

// Middleware
app.use(notFound);
app.use(errorMiddleware);

// Start server
if (process.env.NODE_ENV !== "production") {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}

export default app;