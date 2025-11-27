import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const handler = async (event, context) => {
    // Only allow POST
    if (event.httpMethod !== "POST") {
        return { statusCode: 405, body: "Method Not Allowed" };
    }

    if (!ai) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Server configuration error: API Key missing." }),
        };
    }

    try {
        const { routine, fireTarget } = JSON.parse(event.body);

        if (!routine || !fireTarget) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: "Missing routine or fireTarget" }),
            };
        }

        const modelId = "gemini-2.5-flash";

        const systemInstruction = `
    You are a philosophical Financial Independence coach.
    
    TASK: Analyze the user's "ideal post-FIRE day" routine.

    RULES FOR OUTPUT:
    1. You MUST return a JSON object with exactly two keys: "summary" (array of strings) and "reflection" (string).
    2. IF THE INPUT IS INVALID (gibberish, too short, unrelated):
       - "summary": ["Routine unclear"]
       - "reflection": "A witty, philosophical remark about how clarity of purpose is the first step to freedom. Ask them to try again."
    3. IF THE INPUT IS VALID:
       - "summary": [3-5 concise bullet points summarizing their routine]
       - "reflection": "A short, slightly provocative reflection on their routine, reminding them that happiness comes from habits, not money."
    `;

        const prompt = `
    User's Routine: "${routine}"
    FIRE Target: ${fireTarget}
    `;

        const response = await ai.models.generateContent({
            model: modelId,
            contents: prompt,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        summary: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                        },
                        reflection: {
                            type: Type.STRING,
                        },
                    },
                    required: ["summary", "reflection"],
                },
            },
        });

        const text = response.text;
        if (!text) throw new Error("No response from AI");

        return {
            statusCode: 200,
            body: text, // It's already JSON string from Gemini
            headers: {
                "Content-Type": "application/json",
            },
        };

    } catch (error) {
        console.error("Gemini API Error:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({
                error: "Failed to analyze routine",
                details: error.message,
            }),
        };
    }
};
