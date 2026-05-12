import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey || "");

export const model = genAI.getGenerativeModel({ model: "gemini-pro" });

export async function improveResume(text: string) {
  const prompt = `
    You are a world-class career coach and professional resume writer for top-tier tech companies.
    Your task is to rewrite the following resume text to make it sound more professional, high-impact, and "startup-ready".
    
    Rules:
    - Use strong action verbs (e.g., "Spearheaded", "Architected", "Optimized").
    - Focus on measurable results and achievements.
    - Keep the tone ambitious and futuristic.
    - Format with clear bullet points.
    
    Resume Text:
    ${text}
  `;

  try {
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    // If the first model fails, try the alternative
    console.log("Retrying with backup model...");
    const backupModel = genAI.getGenerativeModel({ model: "gemini-1.0-pro" });
    const result = await backupModel.generateContent(prompt);
    return result.response.text();
  }
}

export async function generateLinkedInBio(details: string) {
  const prompt = `
    You are an expert in personal branding. Rewrite the following details into a stunning, professional, and "visually addictive" LinkedIn bio.
    
    Rules:
    - Make it punchy and ambitious.
    - Use a "Founder/Builder" aesthetic.
    - Include a call to action or a value proposition.
    - Keep it under 200 words.
    
    Details:
    ${details}
  `;

  try {
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.log("Retrying with backup model...");
    const backupModel = genAI.getGenerativeModel({ model: "gemini-1.0-pro" });
    const result = await backupModel.generateContent(prompt);
    return result.response.text();
  }
}
