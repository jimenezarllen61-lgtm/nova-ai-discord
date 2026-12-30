import { Client, Events, GatewayIntentBits, MessageFlags } from "discord.js";
import { config } from "./config.js";
import { askAI } from "./ai.js";

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once(Events.ClientReady, bot => {
  console.log(`NOVA AI conectado como ${bot.user.tag}`);
});

client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "ayuda") {
    await interaction.reply({
      content: "**NOVA AI DISCORD**\n`/ask pregunta:<texto>` consulta al asistente. Puedes elegir OpenAI, Gemini o automático.\n`/ayuda` muestra esta guía.",
      flags: MessageFlags.Ephemeral
    });
    return;
  }

  if (interaction.commandName !== "ask") return;
  const prompt = interaction.options.getString("pregunta", true);
  const provider = (interaction.options.getString("motor") ?? "auto") as "auto" | "openai" | "gemini";
  await interaction.deferReply();

  try {
    const result = await askAI(prompt, provider);
    const label = result.provider === "openai" ? "OpenAI" : "Gemini";
    const output = `**NOVA AI · ${label}**\n${result.answer}`;
    await interaction.editReply(output.length > 2000 ? output.slice(0, 1990) + "…" : output);
  } catch (error) {
    console.error(error);
    await interaction.editReply("No pude responder. Comprueba las claves y los nombres de modelo configurados.");
  }
});

client.login(config.discordToken).catch(error => {
  console.error("Discord login failed", error);
  process.exitCode = 1;
});
