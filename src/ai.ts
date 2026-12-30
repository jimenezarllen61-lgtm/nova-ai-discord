import OpenAI from "openai";
import { GoogleGenAI } from "@google/genai";
import { config } from "./config.js";

type Provider = "openai" | "gemini" | "auto";

const openai = config.openaiKey ? new OpenAI({ apiKey: config.openaiKey }) : undefined;
const gemini = config.geminiKey ? new GoogleGenAI({ apiKey: config.geminiKey }) : undefined;

async function askOpenAI(prompt: string): Promise<string> {
  if (!openai || !config.openaiModel) throw new Error("OpenAI key/model not configured");
  const result = await openai.responses.create({
    model: config.openaiModel,
    instructions: "Eres NOVA AI, asistente de la comunidad NOVA. Responde en español, con claridad y respeto.",
    input: prompt
  });
  if (!result.output_text?.trim()) throw new Error("OpenAI returned an empty response");
  return result.output_text.trim();
}

async function askGemini(prompt: string): Promise<string> {
  if (!gemini || !config.geminiModel) throw new Error("Gemini key/model not configured");
  const result = await gemini.models.generateContent({
    model: config.geminiModel,
    contents: prompt,
    config: { systemInstruction: "Eres NOVA AI, asistente de la comunidad NOVA. Responde en español, con claridad y respeto." }
  });
  const answer = result.text?.trim();
  if (!answer) throw new Error("Gemini returned an empty response");
  return answer;
}

export async function askAI(prompt: string, provider: Provider = "auto") {
  const first = provider === "auto" ? config.primary : provider;
  const order: Array<"openai" | "gemini"> = provider === "auto"
    ? [first, first === "openai" ? "gemini" : "openai"]
    : [first];
  const errors: string[] = [];

  for (const name of order) {
    try {
      const answer = name === "openai" ? await askOpenAI(prompt) : await askGemini(prompt);
      return { answer, provider: name };
    } catch (error) {
      errors.push(`${name}: ${error instanceof Error ? error.message : "unknown error"}`);
    }
  }
  throw new Error(errors.join("; "));
}
