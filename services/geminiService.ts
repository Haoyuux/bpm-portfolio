
import { GoogleGenAI } from "@google/genai";
import { BIO, PROJECTS, SKILLS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_PROMPT = `
You are the AI Assistant for Blaise Pascal Mercado's portfolio. 
Blaise's Bio: ${BIO}
His Projects: ${PROJECTS.map(p => `${p.title}: ${p.description}`).join(', ')}
His Technical Stack:
- Languages: ${SKILLS.filter(s => s.category === 'languages').map(s => s.name).join(', ')}
- Frameworks & Technologies: ${SKILLS.filter(s => s.category === 'frameworks').map(s => s.name).join(', ')}
- Tools: ${SKILLS.filter(s => s.category === 'tools').map(s => s.name).join(', ')}

Answer questions about Blaise professionally and concisely. If you don't know the answer, politely decline.
Be helpful, modern, and tech-savvy. Use "Blaise" to refer to him.
Note: Blaise specializes in Full-Stack development with a strong focus on Angular, ASP.NET, and C#.
`;

export const getGeminiResponse = async (userMessage: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      },
    });
    return response.text || "I'm sorry, I couldn't process that request right now.";
  } catch (error) {
    console.error("Gemini API error:", error);
    return "The AI is currently resting. Please try again later or reach out to Blaise directly!";
  }
};
