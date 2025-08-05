
import { GoogleGenAI } from "@google/genai";

// Ensure API_KEY is available in the environment variables
const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  // This warning is helpful for development.
  console.warn("API key not found. AI features will be disabled and return a default message.");
}

// Lazy initialization for the AI client
let ai: GoogleGenAI | null = null;
const getAiClient = () => {
    if (!ai && API_KEY) {
        ai = new GoogleGenAI({ apiKey: API_KEY });
    }
    return ai;
}

/**
 * Generates a wedding wish using the Gemini API.
 * @param groomName The name of the groom.
 * @param brideName The name of the bride.
 * @returns A promise that resolves to the generated wedding wish string.
 */
export const generateWeddingWish = async (groomName: string, brideName: string): Promise<string> => {
   const client = getAiClient();
   if (!client) {
    return "Selamat menempuh hidup baru! Semoga pernikahan kalian dipenuhi dengan cinta, tawa, dan kebahagiaan selamanya.";
  }
  
  try {
    const prompt = `Buat sebuah ucapan pernikahan yang singkat, tulus, dan kreatif dalam Bahasa Indonesia untuk pasangan bernama ${groomName} dan ${brideName}. Ucapan harus terasa hangat dan penuh doa, cocok untuk ditulis oleh seorang tamu di buku tamu pernikahan mereka. Buat dalam 1-2 kalimat saja.`;

    const response = await client.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            temperature: 0.8,
            topP: 1,
            maxOutputTokens: 100,
        }
    });

    const text = response.text.trim();
    // Clean up potential markdown or unwanted characters
    return text.replace(/["*]/g, '');
  } catch (error) {
    console.error("Error generating wedding wish:", error);
    throw new Error("Failed to generate wish from AI.");
  }
};
