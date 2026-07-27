const { EmbedBuilder } = require('discord.js');
const config = require('../config');

module.exports = {
  info: (desc) => new EmbedBuilder().setColor(config.colors.info).setDescription(desc).setTimestamp(),
  success: (desc) => new EmbedBuilder().setColor(config.colors.success).setDescription(desc).setTimestamp(),
  error: (desc) => new EmbedBuilder().setColor(config.colors.danger).setDescription(desc).setTimestamp(),
  warn: (desc) => new EmbedBuilder().setColor(config.colors.warning).setDescription(desc).setTimestamp(),
};
