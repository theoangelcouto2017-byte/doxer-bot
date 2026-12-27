require("dotenv").config();
const {
  Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder, EmbedBuilder,
} = require("discord.js");
const { lookupDiscord } = require("./sources/discord");
const { lookupInstagram } = require("./sources/instagram");
const { lookupWhatsapp } = require("./sources/whatsapp");
const { lookupFacebook } = require("./sources/facebook");
const { lookupNombre } = require("./sources/nombre");

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

const commands = [
  new SlashCommandBuilder()
    .setName("dox")
    .setDescription("Busca datos personales de un objetivo")
    .addSubcommand(s => s.setName("discord")
      .setDescription("Por ID de Discord")
      .addStringOption(o => o.setName("id").setDescription("ID de Discord").setRequired(true)))
    .addSubcommand(s => s.setName("nombre")
      .setDescription("Por nombre completo")
      .addStringOption(o => o.setName("texto").setDescription("Nombre completo").setRequired(true)))
    .addSubcommand(s => s.setName("instagram")
      .setDescription("Por Instagram")
      .addStringOption(o => o.setName("handle").setDescription("Usuario IG").setRequired(true)))
    .addSubcommand(s => s.setName("whatsapp")
      .setDescription("Por WhatsApp")
      .addStringOption(o => o.setName("telefono").setDescription("Número con prefijo").setRequired(true)))
    .addSubcommand(s => s.setName("facebook")
      .setDescription("Por Facebook")
      .addStringOption(o => o.setName("perfil").setDescription("Perfil o URL").setRequired(true)))
    .toJSON(),
];

client.once("ready", async () => {
  console.log(`Bot listo como ${client.user.tag}`);
  const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);
  await rest.put(Routes.applicationCommands(process.env.CLIENT_ID), { body: commands });
  console.log("Comandos registrados.");
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand() || interaction.commandName !== "dox") return;
  await interaction.deferReply({ ephemeral: true });

  const sub = interaction.options.getSubcommand();
  let result;

  if (sub === "discord") result = await lookupDiscord(client, interaction.options.getString("id"));
  if (sub === "nombre") result = await lookupNombre(interaction.options.getString("texto"));
  if (sub === "instagram") result = await lookupInstagram(interaction.options.getString("handle"));
  if (sub === "whatsapp") result = await lookupWhatsapp(interaction.options.getString("telefono"));
  if (sub === "facebook") result = await lookupFacebook(interaction.options.getString("perfil"));

  const embed = new EmbedBuilder()
    .setTitle(`🔎 Resultado /dox ${sub}`)
    .setDescription("```json\n" + JSON.stringify(result, null, 2).slice(0, 3900) + "\n```")
    .setColor(0x8b0000)
    .setFooter({ text: "Usa estos datos con responsabilidad" })
    .setTimestamp();

  await interaction.editReply({ embeds: [embed] });
});

client.login(process.env.DISCORD_TOKEN);
