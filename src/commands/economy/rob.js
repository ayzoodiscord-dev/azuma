const { SlashCommandBuilder } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { users } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('rob')
    .setDescription('Tenter de voler un membre')
    .addUserOption(o => o.setName('membre').setDescription('Victime').setRequired(true)),
  async execute(interaction) {
    const target = interaction.options.getMember('membre');
    if (!target || target.id === interaction.user.id || target.user.bot) return interaction.reply({ embeds: [errorEmbed('Cible invalide.')], ephemeral: true });
    const robber = users.getOrCreate(interaction.user.id, interaction.guild.id);
    const victim = users.getOrCreate(target.id, interaction.guild.id);
    if (victim.balance < 25) return interaction.reply({ embeds: [errorEmbed('Cette personne n’a pas assez de liquide.')], ephemeral: true });
    if (Math.random() < 0.45) {
      const amount = Math.min(victim.balance, Math.floor(Math.random() * 100) + 25);
      users.setBalance(interaction.user.id, interaction.guild.id, robber.balance + amount);
      users.setBalance(target.id, interaction.guild.id, victim.balance - amount);
      return interaction.reply({ embeds: [successEmbed(`Tu as réussi à voler **${amount}€** à **${target.user.tag}**.`)] });
    }
    const fine = Math.min(robber.balance, Math.floor(Math.random() * 75) + 25);
    users.setBalance(interaction.user.id, interaction.guild.id, robber.balance - fine);
    await interaction.reply({ embeds: [errorEmbed(`Tu t’es fait prendre et tu as perdu **${fine}€**.`)] });
  },
};