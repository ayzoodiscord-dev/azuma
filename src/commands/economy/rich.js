const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { users } = require('../../database/queries');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder().setName('rich').setDescription('Classement des plus riches'),
  async execute(interaction) {
    const top = users.top(interaction.guild.id, 100).sort((a, b) => (b.balance + b.bank) - (a.balance + a.bank)).slice(0, 10);
    const embed = new EmbedBuilder()
      .setColor(config.colors.primary)
      .setTitle('Classement des plus riches')
      .setDescription(top.length ? top.map((u, i) => `**#${i + 1}** <@${u.id}> • ${u.balance + u.bank}€`).join('\n') : 'Aucun membre.');
    await interaction.reply({ embeds: [embed] });
  },
};
