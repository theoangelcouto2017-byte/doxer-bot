const { Client, GatewayIntentBits } = require("discord.js");

async function lookupDiscord(client, discordId) {
  try {
    const user = await client.users.fetch(discordId, { force: true });
    return {
      fuente: "discord",
      discord_id: user.id,
      username: user.username,
      globalName: user.globalName,
      avatar: user.displayAvatarURL({ size: 512 }),
      createdAt: user.createdAt,
    };
  } catch (e) {
    return { fuente: "discord", error: "Usuario no encontrado" };
  }
}
module.exports = { lookupDiscord };
