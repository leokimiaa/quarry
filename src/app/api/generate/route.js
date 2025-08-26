import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req) {
  console.log("🚀 API Route called");
  
  try {
    if (!process.env.GEMINI_API_KEY) {
      console.error("❌ No Gemini API key found");
      return NextResponse.json({ error: "Gemini API key not configured" }, { status: 500 });
    }

    const data = await req.json();
    const topic = data.topic;
    if (!topic) {
      console.error("❌ No topic provided");
      return NextResponse.json({ error: "Topic is required" }, { status: 400 });
    }

    console.log("🎯 Generating 48 ideas for topic:", topic);

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // --- MODIFIED PROMPT TO GENERATE 48 IDEAS ---
    const systemPrompt = `You are a world-class creative content strategist. For the topic "${topic}", generate exactly 48 unique and engaging content ideas.

Ensure a diverse mix of platforms (Twitter, Instagram, LinkedIn, TikTok, YouTube) and aspect ratios (1:1, 4:3, 3:4, 16:9, 9:16).

Return ONLY a valid JSON array where each object has this exact structure:
{
  "id": <unique_number>,
  "platform": "PlatformName",
  "platformIcon": "platform_icon_name",
  "content": "A specific, engaging content idea text.",
  "aspectRatio": "X:X",
  "expandedContent": "A detailed, actionable explanation of how to execute the idea.",
  "hashtags": "#hashtag1 #hashtag2 #hashtag3"
}

Do not include any other text, explanations, or markdown formatting like \`\`\`json. The response must start with '[' and end with ']'.`;

    console.log("🤖 Calling Gemini API for a large batch...");
    const result = await model.generateContent(systemPrompt);
    const response = await result.response;
    const output = await response.text();
    
    let ideas;
    try {
      const cleanOutput = output.replace(/```json\n?|\n?```/g, '').trim();
      ideas = JSON.parse(cleanOutput);
      console.log("✅ Successfully parsed", ideas.length, "ideas");
    } catch (parseError) {
      console.error("❌ JSON parsing failed for large batch:", parseError);
      return NextResponse.json({
        error: "The AI response was not valid JSON. Please try again.",
        details: parseError.message,
      }, { status: 500 });
    }

    if (!Array.isArray(ideas) || ideas.length < 40) { // Check for a reasonably high number
      console.error("❌ AI did not return enough ideas. Count:", ideas.length);
      return NextResponse.json({
        error: `AI failed to generate the required number of ideas. Received ${ideas.length}.`
      }, { status: 500 });
    }

    console.log("🎉 Successfully returning", ideas.length, "ideas");
    return NextResponse.json({ ideas });

  } catch (error) {
    console.error("💥 API Error:", error);
    return NextResponse.json({
      error: "Failed to generate content ideas.",
      details: error.message,
    }, { status: 500 });
  }
}