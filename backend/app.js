import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
app.use(cors());
app.use(bodyParser.json());

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

app.post("/api/suggest", async (req, res) => {
    const { title = "", description = "" } = req.body || {};

    if (!GOOGLE_API_KEY) return res.status(500).json({ error: "Google Gemini key not set on server." });

    try {
        const prompt = `Generate a short response (20-50 words) for this task that follows one of these styles:
        - A fun fact or motivational message related to the task name.
        - A small productivity tip based on the type of task.
        - A random, creative message to encourage task completion.
        - Feel free to get creative and playful.

        Task Title: "${title}".
        Task Description: "${description}".

        Keep the tone friendly, positive, and concise.`;

        const response = await axios.post(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GOOGLE_API_KEY}`,
            {
                contents: [
                    {
                        parts: [{ text: prompt }]
                    }
                ]
            },
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        const text =
            response.data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "No suggestion";

        res.json({ text });
    } catch (err) {
        console.error("Gemini API error:", err.response?.data ?? err.message);
        res.status(500).json({ error: "Gemini API error" });
    }
});

const port = process.env.PORT || 5174;
app.listen(port, () => console.log(`AI server listening on ${port}`));
