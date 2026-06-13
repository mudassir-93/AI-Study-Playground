import { NextRequest, NextResponse } from "next/server";
import { getStudyMode } from "@/lib/study-modes";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  try {
    const { messages, model, temperature, studyMode, pdfContext } =
      await req.json();

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "OpenRouter API key not configured" },
        { status: 500 }
      );
    }

    const mode = getStudyMode(studyMode || "default");
    let systemContent = mode.systemPrompt;

    if (pdfContext) {
      systemContent += `\n\n---\n**PDF DOCUMENT CONTEXT:**\nThe user has uploaded a PDF document. Here is its content:\n\n${pdfContext.substring(0, 12000)}\n\nUse this content to answer questions, create study materials, and help the user learn from this document.`;
    }

    const systemMessage = {
      role: "system",
      content: systemContent,
    };

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer":
            process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
          "X-Title":
            process.env.NEXT_PUBLIC_SITE_NAME || "AI Study Playground",
        },
        body: JSON.stringify({
          model: model || "deepseek/deepseek-r1:free",
          messages: [systemMessage, ...messages],
          temperature: temperature ?? 0.7,
          stream: true,
          max_tokens: 4096,
        }),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json(
        { error: `OpenRouter error: ${error}` },
        { status: response.status }
      );
    }

    // Stream the response back
    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body?.getReader();
        if (!reader) {
          controller.close();
          return;
        }

        const decoder = new TextDecoder();
        let buffer = "";

        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() || "";

            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed || trimmed === "data: [DONE]") continue;
              if (!trimmed.startsWith("data: ")) continue;

              try {
                const json = JSON.parse(trimmed.slice(6));
                const content = json.choices?.[0]?.delta?.content || "";
                if (content) {
                  controller.enqueue(new TextEncoder().encode(content));
                }
              } catch {
                // Skip malformed JSON
              }
            }
          }
        } finally {
          controller.close();
          reader.releaseLock();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
        "Cache-Control": "no-cache",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
