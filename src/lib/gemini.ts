import { GoogleGenerativeAI } from '@google/generative-ai';

if (!process.env.GEMINI_API_KEY) {
  console.warn("Missing GEMINI_API_KEY environment variable. API calls will fail if not provided in the environment.");
}

export const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
