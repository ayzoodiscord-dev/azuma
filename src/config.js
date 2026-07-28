require('dotenv').config();

module.exports = {
  token: process.env.DISCORD_TOKEN,
  clientId: process.env.CLIENT_ID,
  guildId: process.env.GUILD_ID || null,
  defaultPrefix: process.env.DEFAULT_PREFIX || '!',
  colors: {
    primary: 0xFFFFFF,
    success: 0xFFFFFF,
    danger: 0xFFFFFF,
    warning: 0xFFFFFF,
    info: 0xFFFFFF,
    dark: 0xFFFFFF,
    embed: 0xFFFFFF,
  },
  xp: {
    cooldown: 60,
    min: 15,
    max: 25,
  },
};
