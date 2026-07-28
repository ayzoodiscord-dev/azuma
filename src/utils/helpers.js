const { EmbedBuilder } = require('discord.js');
const config = require('../config');

function createEmbed({ title, description, color = config.colors.primary, fields = [], footer, thumbnail, image }) {
  const embed = new EmbedBuilder()
    .setColor(config.colors.embed)
    .setTitle(title || null)
    .setDescription(description || null)
    .setTimestamp();
  if (fields.length) embed.addFields(fields);
  if (footer) embed.setFooter(footer);
  if (thumbnail) embed.setThumbnail(thumbnail);
  if (image) embed.setImage(image);
  return embed;
}

function errorEmbed(message) {
  return createEmbed({ description: message, color: config.colors.danger });
}

function successEmbed(message) {
  return createEmbed({ description: message, color: config.colors.success });
}

function xpForLevel(level) {
  return 5 * Math.pow(level, 2) + 50 * level + 100;
}

function formatDuration(ms) {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  if (days) return `${days}j ${hours % 24}h ${minutes % 60}m`;
  if (hours) return `${hours}h ${minutes % 60}m ${seconds % 60}s`;
  if (minutes) return `${minutes}m ${seconds % 60}s`;
  return `${seconds}s`;
}

function parseDuration(str) {
  const match = str.match(/^(\d+)([smhdj])$/i);
  if (!match) return null;
  const value = parseInt(match[1], 10);
  const unit = match[2].toLowerCase();
  const multipliers = { s: 1000, m: 60000, h: 3600000, d: 86400000, j: 86400000 };
  return value * multipliers[unit];
}

module.exports = { createEmbed, errorEmbed, successEmbed, xpForLevel, formatDuration, parseDuration };
