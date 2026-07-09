import { getDocuments } from "./getDocuments";
import { createEmbedding } from "@/app/utils/gemini";
import { db } from "@/db";
import { documents as documentsTable } from "@/db/schema";
import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd());

export async function generateEmbeddings() {
  const documents = await getDocuments(); // custom function to load docs
  for (const document of documents)  {
    const input = document.pageContent.replace(/\n/g, " ");
    const embedding = await createEmbedding(input);

    await db.insert(documentsTable).values({
      content: input,
      embedding: `[${embedding.join(",")}]`,
    });
  }
}

generateEmbeddings();
