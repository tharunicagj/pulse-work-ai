import ai from "../config/gemini.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";

// POST - Ask Gemini AI (Existing Chatbot)
export const askGemini = async (req, res) => {
    try {
        const { question } = req.body;

        if (!question || typeof question !== "string" || !question.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a question"
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: question.trim()
        });

        const answer = sanitizeOutput(response.text || "");

        return res.status(200).json({
            success: true,
            answer
        });

    } catch (error) {
        console.error("Gemini error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to generate AI response"
        });
    }
};


// POST - Generate Property Summary
export const summarizeProperty = async (req, res) => {
    try {
        const { description } = req.body;

        if (!description || typeof description !== "string" || !description.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a property description"
            });
        }

        if (description.length > 3000) {
            return res.status(400).json({
                success: false,
                message: "Description must not exceed 3000 characters"
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: `Create a short property summary in 2-3 sentences. Use only the information provided. Do not invent details.

Property Description:
${description.trim()}`
        });

        const summary = sanitizeOutput(response.text || "");

        return res.status(200).json({
            success: true,
            summary
        });

    } catch (error) {
        console.error("Property Summary Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to generate property summary"
        });
    }
};