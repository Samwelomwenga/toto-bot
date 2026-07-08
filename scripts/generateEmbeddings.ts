import { getDocuments } from "./getDocuments";
import { createEmbedding } from "@/app/utils/gemini";
import { createClient } from "@supabase/supabase-js";
import { loadEnvConfig } from "@next/env";
import type { Database } from "../lib/database.types";

loadEnvConfig(process.cwd());

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceRoleKey) {
  throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variable");
}

const supabase = createClient<Database>(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

export async function generateEmbeddings() {
  const documents = await getDocuments(); // custom function to load docs
  console.log(`Generating embeddings for ${documents.length} documents of type ${typeof documents}`);
  for (const document of documents)  {
    const input = document.pageContent.replace(/\n/g, " ");
    const embedding = await createEmbedding(input);
    console.log("Generated Gemini embedding", embedding.length);

    const { error } = await supabase.from("documents").insert({
      content: input,
      embedding: `[${embedding.join(",")}]`,
    });

    if (error) {
      throw new Error(error.message);
    }
  }
}

generateEmbeddings().catch((error) => {
  console.error(error);
  process.exit(1);
});
