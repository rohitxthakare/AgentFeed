import express from "express";
import { processInformation } from "../controllers/assistantController.js";

const router = express.Router();

router.post("/", processInformation);

export default router;