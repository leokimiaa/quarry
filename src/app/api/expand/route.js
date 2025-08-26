import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req) {
  console.log("🚀 /api/expand route called");
  
  // This will now find the key from .env.local
  if (!process.env.GEMINI_API_KEY) {
    console.error("❌ No Gemini API key found");
    return NextResponse.json({
      error: "Gemini API key not configured on the server."
    }, { status: 500 });
  }

  try {
    const data = await req.json();
    const { content, platform } = data;

    if (!content) {
      console.error("❌ No content provided in request body");
      return NextResponse.json({
        error: "Content is required for expansion"
      }, { status: 400 });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const systemPrompt = `You are a social media expert. Take this content idea and provide detailed, actionable execution guidance.

    Original Content Idea: "${content}"
    Platform: ${platform || "General"}

    Provide detailed execution tips, including:
    - A step-by-step approach for creating the content.
    - Specific visual or formatting suggestions tailored to the platform.
    - A hook or opening line to grab attention.
    - A call-to-action to encourage engagement.

    Keep the response focused, practical, and around 100-150 words. Write in a helpful, professional tone. Return only the expanded content text, no additional formatting or labels.`;

    const result = await model.generateContent(systemPrompt);
    const response = await result.response;
    const expandedContent = response.text();

    return NextResponse.json({ 
      expandedContent: expandedContent.trim()
    });

  } catch (error) {
    console.error("❌ Expand API Error:", error);
    return NextResponse.json(
      { error: "Failed to expand content idea due to a server error. Please check the server logs for details." },
      { status: 500 }
    );
  }
}