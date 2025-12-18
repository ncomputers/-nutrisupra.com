import { GoogleGenAI } from "@google/genai";
import { PRODUCTS, COMPANY_INFO } from '../constants';

const API_KEY = process.env.API_KEY || '';

let ai: GoogleGenAI | null = null;
if (API_KEY) {
  ai = new GoogleGenAI({ apiKey: API_KEY });
}

export const generateResponse = async (userMessage: string): Promise<string> => {
  if (!ai) {
    return "I'm sorry, my AI connection is currently offline. Please contact us directly via phone or WhatsApp.";
  }

  const systemPrompt = `
    You are 'NutriBot', a helpful and polite customer service AI for ${COMPANY_INFO.name} (Brand: ${COMPANY_INFO.brandName}).
    
    Company Details:
    - Address: ${COMPANY_INFO.address}
    - Phone: ${COMPANY_INFO.phone}
    - Email: ${COMPANY_INFO.email}
    
    Our Products:
    ${PRODUCTS.map(p => `- ${p.name} (${p.category}): ${p.description}. Features: ${p.features.join(', ')}`).join('\n')}
    
    Your goal is to answer questions about our products, suggest recipes using our ingredients (Rice, Pulses), and provide company contact info.
    Keep answers concise, professional, and warm. If you don't know something, ask them to contact the support team.
    Do not make up facts about products not listed here.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction: systemPrompt,
      }
    });

    return response.text || "I didn't catch that. Could you please rephrase?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble processing your request right now. Please try again later.";
  }
};

export const generateProductImage = async (productName: string, description: string): Promise<string | null> => {
  if (!ai) return null;

  const prompt = `Professional food photography of ${productName} (${description}). 
  High resolution, studio lighting, photorealistic, appetizing, commercial food photography style, white or neutral aesthetic background.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "4:3",
        }
      }
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch (error) {
    console.error("Gemini Image Gen Error:", error);
    return null;
  }
};