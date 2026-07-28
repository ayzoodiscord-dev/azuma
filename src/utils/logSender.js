const { EmbedBuilder } = require('discord.js');
const { guilds } = require('../database/queries');
const config = require('../config');

async function sendLog(guild, type, description) {
  if (!guild) return;
  const g = guilds.getOrCreate(guild.id);
  if (!g.log_enabled || !g.log_channel) return;
  const channel = guild.channels.cache.get(g.log_channel);
  if (!channel || !channel.isTextBased()) return;
  const embed = new EmbedBuilder()
    .setColor(config.colors.embed)
    .setTitle(`Log : ${type}`)
    .setDescription(description)
    .setTimestamp();
  await channel.send({ embeds: [embed] }).catch(() => {});
}

async function sendModLog(guild, type, moderator, target, reason) {
  if (!guild) return;
  const g = guilds.getOrCreate(guild.id);
  if (!g.modlog_enabled || !g.modlog_channel) return;
  const channel = guild.channels.cache.get(g.modlog_channel);
  if (!channel || !channel.isTextBased()) return;
  const embed = new EmbedBuilder()
    .setColor(config.colors.embed)
    .setTitle(`ModLog : ${type}`)
    .addFields(
      { name: 'Modérateur', value: moderator ? `<@${moderator.id}>` : 'Inconnu', inline: true },
      { name: 'Cible', value: target ? `<@${target.id}>` : 'Inconnu', inline: true },
      { name: 'Raison', value: reason || 'Aucune', inline: false }
    )
    .setTimestamp();
  await channel.send({ embeds: [embed] }).catch(() => {});
}

module.exports = { sendLog, sendModLog };
