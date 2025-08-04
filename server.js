import express from "express";
import fetch from "node-fetch";
import bodyParser from "body-parser";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 5000;

app.use(express.static(".")); // Serve index.html, style.css, script.js
app.use(bodyParser.json());

// Chat route
app.post("/chat", async (req, res) => {
    const userMessage = req.body.message;

    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [{ role: "user", content: userMessage }]
            })
        });

        const data = await response.json();
        console.log("OpenAI API response:", JSON.stringify(data, null, 2));

        if (!data.choices || !data.choices[0]) {
            return res.json({ reply: `Error: ${data.error?.message || "No response from OpenAI"}` });
        }

        res.json({ reply: data.choices[0].message.content });

    } catch (error) {
        console.error("Error calling OpenAI:", error);
        res.json({ reply: "Something went wrong. Please try again later." });
    }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
