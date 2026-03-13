import { GoogleGenAI } from '@google/genai';

if (!process.env.GEMINI_API_KEY) {
  console.warn("Missing GEMINI_API_KEY environment variable. API calls will fail if not provided in the environment.");
}

export const ai = new GoogleGenAI({});
