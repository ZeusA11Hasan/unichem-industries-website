import { promises as fs } from "fs";
import path from "path";

/**
 * Vercel serverless function that proxies a request to OpenRouter.
 *
 * Expected request body (JSON): { message: string }
 * Response (JSON): { reply: string }
 */
export default async function handler(req: any, res: any) {
    // Only allow POST requests
    if (req.method !== "POST") {
        res.status(405).json({ error: "Method not allowed" });
        return;
    }

    const { message } = req.body ?? {};
    if (!message) {
        res.status(400).json({ error: "Missing 'message' in request body" });
        return;
    }

    // Load knowledge.txt on every request
    const knowledgePath = path.join(process.cwd(), "public", "knowledge.txt");
    let knowledge = "";
    try {
        knowledge = await fs.readFile(knowledgePath, "utf-8");
    } catch (err) {
        console.error("Failed to read knowledge.txt", err);
        res.status(500).json({ error: "Failed to load knowledge" });
        return;
    }

    // Build system prompt that forces the model to answer only from the knowledge
    const systemPrompt = `${knowledge}\n\nYou are an AI assistant for Unichem. Answer only using the above knowledge. If the answer cannot be found, respond exactly with: "Please contact Unichem for more information."`;

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
        console.error("OPENROUTER_API_KEY is not set in environment");
        res.status(500).json({ error: "Server configuration error" });
        return;
    }

    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: "openai/gpt-3.5-turbo",
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: message },
                ],
            }),
        });

        if (!response.ok) {
            const errText = await response.text();
            console.error("OpenRouter API error", response.status, errText);
            throw new Error(`OpenRouter API error ${response.status}`);
        }

        const data = await response.json();
        const reply = data?.choices?.[0]?.message?.content?.trim() ?? "";
        res.status(200).json({ reply });
    } catch (err) {
        console.error("Error calling OpenRouter", err);
        res.status(500).json({ error: "Failed to get response from OpenRouter" });
    }
}

