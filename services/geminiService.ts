// AI Service disabled as Chatbot feature has been removed.
// import { GoogleGenAI } from "@google/genai";

export const generateChatResponse = async (history: {role: string, parts: string[]}[], message: string): Promise<string> => {
    return "AI Chatbot is currently disabled.";
};