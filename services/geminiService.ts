import { GeminiReflectionResult } from "../types";

const API_URL = '/.netlify/functions/analyze';

export const analyzeRoutine = async (
  routineText: string,
  fireTarget: number
): Promise<GeminiReflectionResult> => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        routine: routineText,
        fireTarget: fireTarget
      }),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.statusText}`);
    }

    const data = await response.json();
    return data as GeminiReflectionResult;

  } catch (error) {
    console.error("API Error:", error);
    // Fallback in case of error
    return {
      summary: ["Could not analyze routine due to connection error."],
      reflection: "Remember: The goal isn't the money, it's the freedom to choose how you spend your time. Start living your ideal micro-routine today."
    };
  }
};
