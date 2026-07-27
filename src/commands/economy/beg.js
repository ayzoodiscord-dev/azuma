const { SlashCommandBuilder } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { users } = require('../../database/queries');

const COOLDOWN = 5 * 60;

module.exports = {
  data: new SlashCommandBuilder().setName('beg').setDescription('Mendier de l\'argent'),
  async execute(interaction) {
    const u = users.getOrCreate(interaction.user.id, interaction.guild.id);
    const now = Math.floor(Date.now() / 1000);
    if (now - u.beg_last < COOLDOWN) {
      const remaining = COOLDOWN - (now - u.beg_last);
      return interaction.reply({ embeds: [errorEmbed(`Réessaie dans <t:${now + remaining}:R>.`)], ephemeral: true });
    }
    const win = Math.random() > 0.4;
    const amount = win ? Math.floor(Math.random() * 50) + 10 : 0;
    if (win) users.setBalance(interaction.user.id, interaction.guild.id, u.balance + amount);
    users.setCooldown(interaction.user.id, interaction.guild.id, 'beg', now);
    await interaction.reply({ embeds: [successEmbed(win ? `Quelqu'un t'a donné **${amount}€**.` : 'Personne ne t\'a donné de monnaie aujourd\'hui.')] });
  },
};
