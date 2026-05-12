import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey || "");

export async function POST(req: Request) {
  try {
    const { text, type } = await req.json();
    
    // Using Gemini 2.5 Flash for everything as requested
    const modelsToTry = ["gemini-2.5-flash"];
    let lastError = null;

    for (const modelName of modelsToTry) {
      try {
        console.log(`Trying model: ${modelName}`);
        const model = genAI.getGenerativeModel({ model: modelName });
        
        let prompt = "";
        if (type === "resume") {
          prompt = `
            REWRITE THE FOLLOWING RESUME TEXT. 
            ONLY OUTPUT THE FINAL REWRITTEN CONTENT. 
            DO NOT INCLUDE INTRODUCTIONS, EXPLANATIONS, OR CONVERSATIONAL TEXT. 
            DO NOT INCLUDE "KEY CHANGES" SECTIONS.
            USE STRONG ACTION VERBS AND A PREMIUM STARTUP AESTHETIC.
            
            RESUME TEXT:
            ${text}
          `;
        } else {
          prompt = `
            GENERATE A PREMIUM LINKEDIN BIO.
            ONLY OUTPUT THE FINAL BIO CONTENT.
            DO NOT INCLUDE INTRODUCTIONS, EXPLANATIONS, OR CONVERSATIONAL TEXT.
            KEEP IT PUNCHY, AMBITIOUS, AND FOUNDER-LIKE.
            
            DETAILS:
            ${text}
          `;
        }

        const result = await model.generateContent(prompt);
        const response = await result.response;
        return NextResponse.json({ text: response.text() });
      } catch (err) {
        lastError = err;
        console.error(`Model ${modelName} failed. Trying next...`);
        continue;
      }
    }

    throw lastError;
  } catch (error: any) {
    console.error("API Route Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
