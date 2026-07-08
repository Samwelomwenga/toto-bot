import { openai } from "@ai-sdk/openai";
import { createUIMessageStreamResponse, streamText, toUIMessageStream } from "ai";
import { injectCustomData } from "./injectCustomData";

export const runtime = "edge";


export async function POST(req: Request) {
  // Extract the `messages` from the body of the request
  const { messages } = await req.json();
  const messagesWithCustomData = await injectCustomData(messages);
  // Request the OpenAI API for the response based on the prompt
  const result = streamText({
    model: openai("gpt-4o-mini"),
    messages: messagesWithCustomData,
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
