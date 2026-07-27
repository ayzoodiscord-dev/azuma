const { SlashCommandBuilder } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { users } = require('../../database/queries');

const COOLDOWN = 24 * 60 * 60;

module.exports = {
  data: new SlashCommandBuilder().setName('daily').setDescription('Réclamer ta récompense quotidienne'),
  async execute(interaction) {
    const u = users.getOrCreate(interaction.user.id, interaction.guild.id);
    const now = Math.floor(Date.now() / 1000);
    if (now - u.daily_last < COOLDOWN) {
      const remaining = COOLDOWN - (now - u.daily_last);
      return interaction.reply({ embeds: [errorEmbed(`Réessaie dans <t:${now + remaining}:R>.`)], ephemeral: true });
    }
    const amount = Math.floor(Math.random() * 200) + 100;
    users.setBalance(interaction.user.id, interaction.guild.id, u.balance + amount);
    users.setCooldown(interaction.user.id, interaction.guild.id, 'daily', now);
    await interaction.reply({ embeds: [successEmbed(`Tu as réclamé **${amount}€** aujourd'hui !`)] });
  },
};
