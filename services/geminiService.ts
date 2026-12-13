
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeCityWaste = async (city: string, problem: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a structured AI solution for waste management problem in ${city}: ${problem}. Focus on technologies like Computer Vision, IoT, or Machine Learning.`,
      config: {
        systemInstruction: "You are a senior urban planning AI consultant specializing in waste management."
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Error generating analysis. Please try again.";
  }
};

export const generateSyntheticWasteData = async (scenario: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a realistic municipal waste dataset for simulation. Scenario: ${scenario}. Return a JSON array of objects. Each object should have: "ward", "wasteType", "weightTons", "collectionStatus" (Collected, Pending, Overflow), and "timestamp".`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              ward: { type: Type.STRING },
              wasteType: { type: Type.STRING },
              weightTons: { type: Type.NUMBER },
              collectionStatus: { type: Type.STRING },
              timestamp: { type: Type.STRING }
            },
            required: ["ward", "wasteType", "weightTons", "collectionStatus", "timestamp"]
          }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Generation error:", error);
    return null;
  }
};

export const explainPrediction = async (prediction: any, features: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Explain why the waste management model predicted efficiency of ${prediction}% based on these factors: ${JSON.stringify(features)}. Use non-technical language for a city official.`,
    });
    return response.text;
  } catch (error) {
    return "Could not explain prediction at this time.";
  }
};

export const classifyWasteGemini = async (description: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Classify the following waste item: "${description}". Return JSON with keys: "type" (Organic, Plastic, Paper, Metal, Glass, Electronic), "recyclable" (boolean), "confidence" (number 0-1), and "reason" (string).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            type: { type: Type.STRING },
            recyclable: { type: Type.BOOLEAN },
            confidence: { type: Type.NUMBER },
            reason: { type: Type.STRING }
          },
          required: ["type", "recyclable", "confidence", "reason"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Classification error:", error);
    return null;
  }
};
