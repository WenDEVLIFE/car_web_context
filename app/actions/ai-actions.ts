"use server";

import { extractPdfText } from "@/lib/pdf-utils";

const OPEN_ROUTER_API_KEY = process.env.OPEN_ROUTER_API_KEY;
const MODEL_ID = "meta-llama/llama-3.2-3b-instruct";

export async function askBydAssistant(query: string) {
  if (!OPEN_ROUTER_API_KEY) {
    throw new Error("OpenRouter API Key is missing in environment variables");
  }

  try {
    // 1. Extract context from PDF
    // In a production app, we would cache this text instead of re-parsing every time.
    const fullText = await extractPdfText("BYD_BROOM2X.pdf");

    // 2. Filter for Atto 2 context specifically if possible (Simple implementation)
    // We take the most relevant chunks or just a large chunk if it fits.
    // Llama 3.2 3B has a large context window, but we'll limit it for speed.
    const context = fullText.slice(0, 100000); // Take the first 20k characters for now

    // 3. Call OpenRouter
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPEN_ROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "BYD Intelligence Center"
      },
      body: JSON.stringify({
        model: MODEL_ID,
        messages: [
          {
            role: "system",
            content: `You are an expert technical assistant for BYD vehicles. 
            Your primary focus is the BYD ATTO 2. 
            Use the provided context from the vehicle manual to answer the user's question. 
            If the information is not in the manual, use your general knowledge but specify it's not from the official manual.
            Be technical, precise, and helpful.
            
            Manual Context:
            ${context}`
          },
          {
            role: "user",
            content: query
          }
        ]
      })
    });

    const data = await response.json();

    if (data.error) {
      console.error("OpenRouter Error:", data.error);
      return { error: data.error.message || "Failed to get response from AI" };
    }

    return {
      answer: data.choices[0].message.content,
      model: data.model
    };

  } catch (error) {
    console.error("Assistant Error:", error);
    return { error: "An unexpected error occurred while processing your request." };
  }
}
