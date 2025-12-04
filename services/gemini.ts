import { GoogleGenAI, Type } from "@google/genai";
import { WebsitePlan } from '../types';

const apiKey = process.env.API_KEY || '';

// Initialize the Gemini client
const ai = new GoogleGenAI({ apiKey });

export const generateWebsitePlan = async (prompt: string): Promise<WebsitePlan | null> => {
  if (!apiKey) {
    console.error("API Key is missing. Please set process.env.API_KEY.");
    // Return a mock response if no key is present for demo purposes in restricted environments,
    // though the instructions say assume it's there. We'll stick to the real call logic.
    return null;
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a high-level visual plan for a website based on this request: "${prompt}". 
      Keep the tagline punchy. Suggest 3 main sections.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "Name of the website concept" },
            tagline: { type: Type.STRING, description: "A catchy hero tagline" },
            sections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  layoutType: { type: Type.STRING, enum: ["hero", "grid", "split", "centered"] },
                  suggestedColors: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text) as WebsitePlan;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};