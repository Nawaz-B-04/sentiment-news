// services/embeddings.js
const OpenAI = require("openai");
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const localCache = new Map(); // in-memory cache; swap for persistent cache in prod

async function getEmbedding(text) {
  if (!text) return null;
  if (localCache.has(text)) return localCache.get(text);

  // call OpenAI embeddings
  const resp = await client.embeddings.create({
    model: "text-embedding-3-small", // or "text-embedding-3-large"
    input: text
  });

  const emb = resp.data[0].embedding;
  localCache.set(text, emb);
  return emb;
}

module.exports = { getEmbedding, localCache };
