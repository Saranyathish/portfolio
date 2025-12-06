import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

let ai: GoogleGenAI | null = null;

export const initializeGemini = () => {
  if (process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  } else {
    console.warn("Gemini API Key is missing. Chat functionality will be disabled.");
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!ai) {
    initializeGemini();
    if (!ai) return "I'm sorry, my AI brain is currently offline (API Key missing). Please contact Saranya directly.";
  }

  try {
    const model = ai!.models; // Non-null assertion safely used after check
    
    // We use a simple generateContent call with system instruction in config
    const response = await model.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "I didn't catch that. Could you rephrase?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting right now. Please try again later.";
  }
};