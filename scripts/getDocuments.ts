import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { convert } from "html-to-text";

const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 2000,
  chunkOverlap: 100,
});

const URL = "https://www.seattlechildrens.org/conditions/a-z/";

export const getDocuments = async () => {
  const response = await fetch(URL);

  if (!response.ok) {
    throw new Error(`Failed to fetch ${URL}: ${response.status} ${response.statusText}`);
  }

  const html = await response.text();
  const text = convert(html).replace(/\n/g, " ");

  return await splitter.createDocuments([text]);
};
