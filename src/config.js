require('dotenv').config();

module.exports = {
  token: process.env.DISCORD_TOKEN,
  clientId: process.env.CLIENT_ID,
  guildId: process.env.GUILD_ID || null,
  defaultPrefix: process.env.DEFAULT_PREFIX || '!',
  colors: {
    primary: 0x5865F2,
    success: 0x57F287,
    danger: 0xED4245,
    warning: 0xFEE75C,
    info: 0x5865F2,
    dark: 0x23272A,
  },
  xp: {
    cooldown: 60,
    min: 15,
    max: 25,
  },
};
