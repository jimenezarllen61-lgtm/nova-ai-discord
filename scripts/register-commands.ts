import "dotenv/config";
import { REST, Routes, SlashCommandBuilder } from "discord.js";

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.DISCORD_CLIENT_ID;
const guildId = process.env.DISCORD_GUILD_ID;
if (!token || !clientId) throw new Error("Set DISCORD_TOKEN and DISCORD_CLIENT_ID");

const commands = [
  new SlashCommandBuilder()
    .setName("ask")
    .setDescription("Pregunta a NOVA AI")
    .addStringOption(o => o.setName("pregunta").setDescription("Tu pregunta").setRequired(true).setMaxLength(1500))
    .addStringOption(o => o.setName("motor").setDescription("Proveedor de IA").addChoices(
      { name: "Automático (principal y respaldo)", value: "auto" },
      { name: "OpenAI", value: "openai" },
      { name: "Gemini", value: "gemini" }
    )),
  new SlashCommandBuilder().setName("ayuda").setDescription("Ayuda de NOVA AI")
].map(command => command.toJSON());

const rest = new REST({ version: "10" }).setToken(token);
await rest.put(guildId ? Routes.applicationGuildCommands(clientId, guildId) : Routes.applicationCommands(clientId), { body: commands });
console.log("NOVA AI commands registered.");
