import express from "express";
import {
    askGemini,
    summarizeProperty
} from "../controller/aiController.js";

import aiRateLimiter from "../middleware/aiRateLimiter.js";

const router = express.Router();

// POST - Ask Gemini AI
router.post("/ask", aiRateLimiter, askGemini);

// POST - Generate Property Summary
router.post("/summarize", aiRateLimiter, summarizeProperty);

export default router;