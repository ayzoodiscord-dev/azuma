const { users, guilds } = require('../database/queries');
const { xpForLevel } = require('../utils/helpers');
const config = require('../config');

const cooldowns = new Map();

module.exports = {
  name: 'messageCreate',
  async execute(message, client) {
    if (message.author.bot || !message.guild) return;

    const guildConfig = guilds.getOrCreate(message.guild.id);
    if (!guildConfig.level_enabled) return;

    const key = `${message.author.id}-${message.guild.id}`;
    const now = Date.now();
    if (cooldowns.has(key) && now - cooldowns.get(key) < config.xp.cooldown * 1000) return;
    cooldowns.set(key, now);

    const user = users.getOrCreate(message.author.id, message.guild.id);
    users.incrementMessages(message.author.id, message.guild.id);

    const min = config.xp.min;
    const max = config.xp.max;
    const gain = Math.floor(Math.random() * (max - min + 1)) + min;
    const newXp = user.xp + gain;
    const xpNeeded = xpForLevel(user.level + 1);

    if (newXp >= xpNeeded) {
      users.setLevel(message.author.id, message.guild.id, user.level + 1);
      if (guildConfig.level_channel) {
        const channel = message.guild.channels.cache.get(guildConfig.level_channel);
        if (channel && channel.isTextBased()) {
          channel.send(`🎉 Félicitations <@${message.author.id}>, tu passes au niveau **${user.level + 1}** !`).catch(() => {});
        }
      }
    }

    users.setXp(message.author.id, message.guild.id, newXp);
  },
};
