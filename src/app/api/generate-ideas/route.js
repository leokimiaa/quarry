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

    console.log("🎯 Generating ideas for topic:", topic);

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
      },
    });

    const systemPrompt = `You are a world-class creative content strategist. For the topic "${topic}", generate exactly 48 unique and engaging content ideas.

Ensure a diverse mix of platforms (Twitter, Instagram, LinkedIn, TikTok, YouTube) and aspect ratios (1:1, 4:3, 3:4, 16:9, 9:16).

For each idea, also generate a relevant link that could be:
- A platform-specific creation URL (like Twitter compose, Instagram create, LinkedIn post creation)
- A relevant tool or resource for creating that type of content
- A trending hashtag page for the topic
- A related educational resource or inspiration source

Return ONLY a valid JSON array where each object has this exact structure:
{
  "id": <unique_number>,
  "platform": "PlatformName",
  "platformIcon": "platform_icon_name", 
  "content": "A specific, engaging content idea text.",
  "aspectRatio": "X:X",
  "expandedContent": "A detailed, actionable explanation of how to execute the idea.",
  "hashtags": "#hashtag1 #hashtag2 #hashtag3",
  "link": "https://relevant-url-for-this-content-idea.com"
}

For platform-specific links, use these PUBLIC, accessible formats (no authentication required):
- Twitter/X: "https://twitter.com/hashtag/[relevant-hashtag-without-#]" or "https://twitter.com/search?q=[topic-related-search]"
- Instagram: "https://www.instagram.com/explore/tags/[relevant-hashtag-without-#]" or "https://www.instagram.com/explore/"
- LinkedIn: "https://www.linkedin.com/feed/hashtag/[relevant-hashtag-without-#]" or "https://www.linkedin.com/search/results/content/?keywords=[topic-search]"
- TikTok: "https://www.tiktok.com/tag/[relevant-hashtag-without-#]" or "https://www.tiktok.com/search?q=[topic-search]"
- YouTube: "https://www.youtube.com/results?search_query=[topic-related-search]" or "https://www.youtube.com/hashtag/[relevant-hashtag-without-#]"

Alternatively, link to accessible content like:
- Public hashtag exploration pages
- Search results for the topic
- Educational YouTube videos about the topic
- Trending content related to the topic
- Free tools like Canva, Figma, or content creation resources

Make sure ALL links are publicly accessible without requiring login or authentication.

CRITICAL: Your response must be ONLY valid JSON. Do not include any text before or after the JSON array. Start with '[' and end with ']'.`;

    console.log("🤖 Calling Gemini API...");

    const result = await model.generateContent(systemPrompt);
    const response = await result.response;
    const output = await response.text();

    console.log("📥 Raw API response length:", output.length);
    console.log("📥 First 200 characters:", output.substring(0, 200));

    let ideas;
    try {
      // More aggressive cleaning of the response
      let cleanOutput = output.trim();
      
      // Remove common markdown code block markers
      cleanOutput = cleanOutput.replace(/^```json\s*/i, '');
      cleanOutput = cleanOutput.replace(/^```\s*/i, '');
      cleanOutput = cleanOutput.replace(/\s*```$/i, '');
      
      // Remove any text before the first '['
      const firstBracket = cleanOutput.indexOf('[');
      if (firstBracket > 0) {
        cleanOutput = cleanOutput.substring(firstBracket);
      }
      
      // Remove any text after the last ']'
      const lastBracket = cleanOutput.lastIndexOf(']');
      if (lastBracket >= 0 && lastBracket < cleanOutput.length - 1) {
        cleanOutput = cleanOutput.substring(0, lastBracket + 1);
      }

      console.log("🧹 Cleaned output length:", cleanOutput.length);
      console.log("🧹 First 200 characters of cleaned:", cleanOutput.substring(0, 200));

      ideas = JSON.parse(cleanOutput);
      console.log("✅ Successfully parsed", ideas.length, "ideas");
      
      // Validate that each idea has required fields
      ideas.forEach((idea, index) => {
        if (!idea.link) {
          console.warn(`⚠️ Idea ${index + 1} missing link, adding fallback`);
          const platformLinks = {
            'Twitter': 'https://twitter.com/search?q=' + encodeURIComponent(topic),
            'X (Twitter)': 'https://twitter.com/search?q=' + encodeURIComponent(topic), 
            'Instagram': 'https://www.instagram.com/explore/',
            'LinkedIn': 'https://www.linkedin.com/search/results/content/?keywords=' + encodeURIComponent(topic),
            'TikTok': 'https://www.tiktok.com/search?q=' + encodeURIComponent(topic),
            'YouTube': 'https://www.youtube.com/results?search_query=' + encodeURIComponent(topic)
          };
          idea.link = platformLinks[idea.platform] || 'https://google.com/search?q=' + encodeURIComponent(topic);
        }
        
        // Ensure required fields exist
        if (!idea.id) idea.id = index + 1;
        if (!idea.platformIcon) {
          const iconMap = {
            'Twitter': 'x',
            'X (Twitter)': 'x',
            'Instagram': 'instagram',
            'LinkedIn': 'linkedin',
            'TikTok': 'tiktok',
            'YouTube': 'youtube'
          };
          idea.platformIcon = iconMap[idea.platform] || 'x';
        }
      });
      
    } catch (parseError) {
      console.error("❌ JSON parsing failed:");
      console.error("Parse error:", parseError.message);
      console.error("Raw output:", output);
      
      // Return fallback data with error info
      return NextResponse.json({
        error: "AI response was not valid JSON",
        details: parseError.message,
        rawOutput: output.substring(0, 500) + (output.length > 500 ? "..." : ""),
        fallback: true,
        ideas: generateFallbackIdeas(topic)
      }, { status: 200 }); // Return 200 so frontend can handle fallback
    }

    if (!Array.isArray(ideas) || ideas.length < 5) {
      console.error("❌ AI did not return enough ideas. Count:", ideas?.length);
      return NextResponse.json({
        error: `AI returned insufficient ideas. Got ${ideas?.length || 0} ideas.`,
        fallback: true,
        ideas: generateFallbackIdeas(topic)
      }, { status: 200 });
    }

    console.log("🎉 Successfully returning", ideas.length, "ideas");
    return NextResponse.json({ ideas });

  } catch (error) {
    console.error("💥 API Error:", error);
    console.error("💥 Error details:", error.message);
    console.error("💥 Stack:", error.stack);
    
    return NextResponse.json({
      error: "Failed to generate content ideas",
      details: error.message,
      fallback: true,
      ideas: generateFallbackIdeas(topic || "general content")
    }, { status: 200 });
  }
}

// Fallback function to generate mock ideas
function generateFallbackIdeas(topic) {
  const mockTemplates = [
    {
      platform: "Instagram",
      platformIcon: "instagram",
      content: "Share behind-the-scenes content",
      hashtags: "#behindthescenes #authentic #content",
      link: "https://www.instagram.com/explore/"
    },
    {
      platform: "X (Twitter)",
      platformIcon: "x",
      content: "Create an educational thread",
      hashtags: "#thread #education #tips",
      link: "https://twitter.com/search?q=" + encodeURIComponent(topic)
    },
    {
      platform: "LinkedIn",
      platformIcon: "linkedin",
      content: "Write a professional insight post",
      hashtags: "#professional #insights #business",
      link: "https://www.linkedin.com/search/results/content/?keywords=" + encodeURIComponent(topic)
    },
    {
      platform: "TikTok",
      platformIcon: "tiktok",
      content: "Make a quick tutorial video",
      hashtags: "#tutorial #tips #howto",
      link: "https://www.tiktok.com/search?q=" + encodeURIComponent(topic)
    },
    {
      platform: "YouTube",
      platformIcon: "youtube",
      content: "Create an in-depth explanation video",
      hashtags: "#education #tutorial #explained",
      link: "https://www.youtube.com/results?search_query=" + encodeURIComponent(topic)
    }
  ];

  return Array.from({ length: 48 }, (_, i) => {
    const template = mockTemplates[i % mockTemplates.length];
    return {
      ...template,
      id: i + 1,
      content: `${template.content} about ${topic}`,
      aspectRatio: "16:9",
      expandedContent: `This ${template.platform} content idea focuses on ${topic}. You can create engaging content by sharing your expertise and connecting with your audience through authentic storytelling and valuable insights.`
    };
  });
}