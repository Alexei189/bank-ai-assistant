import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY;
const model = process.env.OPENAI_MODEL;

if (!apiKey) {
  throw new Error("OPENAI_API_KEY is not configured");
}

if (!model) {
  throw new Error("OPENAI_MODEL is not configured");
}

export const openai = new OpenAI({
  apiKey
});

export const modelName = model;
