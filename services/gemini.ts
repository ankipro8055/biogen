
import { GoogleGenAI } from "@google/genai";
import { Platform, Tone } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateBios(params: {
  platform: Platform;
  tone: Tone;
  description: string;
  includeEmojis: boolean;
  count?: number;
}): Promise<string[]> {
  const { platform, tone, description, includeEmojis, count = 3 } = params;

  const prompt = `
    Generate ${count} professional and engaging social media bios for ${platform}.
    The tone should be ${tone}.
    User details: ${description}.
    Instructions:
    - Keep it within ${platform === Platform.TWITTER ? '280' : '150'} characters.
    - ${includeEmojis ? 'Include relevant emojis.' : 'Do not include emojis.'}
    - Provide each bio on a new line.
    - Do not include any introductory or concluding text. Just the bios.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.8,
        topP: 0.9,
      }
    });

    const text = response.text || '';
    return text.split('\n').filter(line => line.trim().length > 0).slice(0, count);
  } catch (error) {
    console.error("AI Core Error:", error);
    throw new Error("Failed to generate bios. Please try again later.");
  }
}
