import { GoogleGenAI, Type } from "@google/genai";
import { DiseaseAnalysis } from "../types";

const processImage = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64Data = base64String.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const analyzeDiseaseImage = async (file: File): Promise<DiseaseAnalysis> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key is missing. Please check your environment configuration.");
    }

    const ai = new GoogleGenAI({ apiKey });
    const base64Data = await processImage(file);

    const modelId = "gemini-3-flash-preview"; 

    const prompt = `
      You are an expert medical AI assistant specialized in dermatology and general visible disease identification. 
      Analyze the provided image.
      
      1. Determine if the image contains a recognizable medical condition (e.g., skin rash, infection, visible abnormality).
      2. If yes, identify the most likely disease or condition.
      3. Provide a confidence level estimate (e.g., "High", "Medium", "Low" or a percentage).
      4. Provide a brief description, common symptoms, and general treatment suggestions (informational only).
      5. If the image is not related to a medical condition or is unclear, set 'isMedicalCondition' to false.
      
      CRITICAL: You MUST act as an educational tool. Always include a strong disclaimer that this is not a professional diagnosis.
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: file.type,
              data: base64Data,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diseaseName: { type: Type.STRING },
            confidence: { type: Type.STRING },
            description: { type: Type.STRING },
            symptoms: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            treatments: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            isMedicalCondition: { type: Type.BOOLEAN },
            disclaimer: { type: Type.STRING },
          },
          required: ["diseaseName", "confidence", "description", "symptoms", "treatments", "isMedicalCondition", "disclaimer"],
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response received from AI model.");
    }

    const result = JSON.parse(text) as DiseaseAnalysis;
    return result;

  } catch (error) {
    console.error("Error analyzing image:", error);
    throw new Error("Failed to analyze the image. Please try again.");
  }
};