import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = process.env.GEMINI_API_KEY ?? '';

export function getGeminiModel() {
  if (!API_KEY) throw new Error('GEMINI_API_KEY is not set in environment variables.');
  const genAI = new GoogleGenerativeAI(API_KEY);
  return genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
}
