const { EmbedBuilder } = require('discord.js');
const config = require('../config');

module.exports = {
  info: (desc) => new EmbedBuilder().setColor(config.colors.embed).setDescription(desc).setTimestamp(),
  success: (desc) => new EmbedBuilder().setColor(config.colors.embed).setDescription(desc).setTimestamp(),
  error: (desc) => new EmbedBuilder().setColor(config.colors.embed).setDescription(desc).setTimestamp(),
  warn: (desc) => new EmbedBuilder().setColor(config.colors.embed).setDescription(desc).setTimestamp(),
};
