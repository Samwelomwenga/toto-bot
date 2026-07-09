import { google } from "@ai-sdk/google";
import { createUIMessageStreamResponse, streamText, toUIMessageStream } from "ai";
import { injectCustomData } from "./injectCustomData";

export const runtime = "nodejs";


export async function POST(req: Request) {
  // Extract the `messages` from the body of the request
  const { messages } = await req.json();
  const messagesWithCustomData = await injectCustomData(messages);
  // Request Gemini for the response based on the prompt.
  const result = streamText({
    model: google("gemini-2.5-flash"),
    messages: messagesWithCustomData,
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
