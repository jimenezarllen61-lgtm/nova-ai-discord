import "dotenv/config";

const required = (key: string): string => {
  const value = process.env[key]?.trim();
  if (!value) throw new Error(`Missing environment variable: ${key}`);
  return value;
};

export const config = {
  discordToken: required("DISCORD_TOKEN"),
  discordClientId: required("DISCORD_CLIENT_ID"),
  guildId: process.env.DISCORD_GUILD_ID?.trim(),
  openaiKey: process.env.OPENAI_API_KEY?.trim(),
  openaiModel: process.env.OPENAI_MODEL?.trim(),
  geminiKey: process.env.GEMINI_API_KEY?.trim(),
  geminiModel: process.env.GEMINI_MODEL?.trim(),
  primary: process.env.AI_PRIMARY_PROVIDER === "gemini" ? "gemini" : "openai"
} as const;

if (!config.openaiKey && !config.geminiKey) {
  throw new Error("Configure at least one AI API key.");
}
