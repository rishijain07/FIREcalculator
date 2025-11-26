import { GoogleGenAI, Type } from "@google/genai";
import { GeminiReflectionResult } from "../types";

const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const analyzeRoutine = async (
  routineText: string,
  fireTarget: number
): Promise<GeminiReflectionResult> => {
  if (!apiKey) {
    console.warn("No API Key found, returning mock data.");
    return {
        summary: ["Wake up naturally.", "Read books.", "Walk in nature."],
        reflection: "Mock reflection: API key missing."
    };
  }

  const modelId = "gemini-2.5-flash";
  
  const systemInstruction = `
    You are a philosophical Financial Independence coach. Your style is direct, minimal, and slightly challenging. Not sales-y.
    
    You will receive a user's description of their ideal post-FIRE (Financial Independence, Retire Early) day.
    
    Your goal is to:
    1. Summarize their routine into 3-5 concise bullet points.
    2. Provide a short reflection.
       - Highlight which parts of their routine cost almost nothing and can be started today.
       - Remind them that happiness comes from routine, not the "glory" of hitting a net worth number.
       - Be slightly provocative: Challenge them if their routine sounds boring or escapist.
  `;

  const prompt = `
    User's estimated FIRE Target: ${fireTarget} INR.
    User's Description of their routine: "${routineText}"
    
    Output JSON with two keys: 'summary' (array of strings) and 'reflection' (string).
  `;

  try {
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
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as GeminiReflectionResult;

  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback in case of error
    return {
      summary: ["Could not analyze routine due to connection error."],
      reflection: "Remember: The goal isn't the money, it's the freedom to choose how you spend your time. Start living your ideal micro-routine today."
    };
  }
};
