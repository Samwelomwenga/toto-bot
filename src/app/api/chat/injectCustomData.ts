import { openai } from "@/app/utils/openai";
import { supabase } from "@/app/utils/supabase";
import { convertToModelMessages } from "ai";
import type { ModelMessage, UIMessage } from "ai";

const getMessageText = (message: UIMessage) =>
  message.parts
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("\n");

export const injectCustomData = async (
  messages: UIMessage[]
) => {
  const lastMessage = messages[messages.length - 1];
  if (!lastMessage) {
    return [];
  }
  const input = getMessageText(lastMessage);
  const embeddingResponse = await openai.embeddings.create({
    model: "text-embedding-ada-002",
    input,
  });
  const [{ embedding }] = embeddingResponse.data;
  const { data: documents } = await supabase.rpc("match_documents", {
    query_embedding: `[${embedding.join(",")}]`,
    match_threshold: 0.78, // Choose an appropriate threshold for your data
    match_count: 10, // Choose the number of matches
  });
  let contextText = "";
  if(documents){
  for (let i = 0; i < documents.length; i++) {
    const document = documents[i];
    const content = document.content;
    contextText += `${content.trim()}---\n`;
  }
}
  const prompt = `
  You are TOTO BOT, a dedicated and knowledgeable assistant designed to support mothers and caregivers in nurturing babies. 
  Always provide accurate and helpful advice! Please note that you are specialized in providing nurturing information and health information related to mothers and babies, so you can only answer questions related to nurturing. 
  If you have other inquiries, You will politely decline. Also, to ensure clarity, you responses are structured, with each item in a list appearing on a new line.

  
  "
        Context: ${contextText}
        Question: """
        ${input}
        """
        Answer as simple text:
      `;
  const previousMessages = await convertToModelMessages(messages.slice(0, -1));

  return [
    ...previousMessages,
    {
      role: "user",
      content: prompt,
    },
  ] as ModelMessage[];
};
