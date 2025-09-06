import type { NextRequest } from "next/server";
import { weatherAgent } from "@/lib/mastra-config";

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message?.trim()) {
      return Response.json({ error: "Message is required" }, { status: 400 });
    }

    try {
      const response = await weatherAgent.chat(message);

      // Create a ReadableStream to stream the response
      const streamResponse = new ReadableStream({
        start(controller) {
          controller.enqueue(new TextEncoder().encode(response));
          controller.close();
        }
      });

      return new Response(streamResponse, {
        headers: {
          "Content-Type": "text/plain; charset=utf-8"
        }
      });
    } catch (error) {
      console.error("Error from Mastra API:", error);
      return Response.json(
        { error: "Failed to get weather information" },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Error processing request:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
