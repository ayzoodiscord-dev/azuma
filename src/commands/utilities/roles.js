const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder().setName('roles').setDescription('Afficher les rôles du serveur'),
  async execute(interaction) {
    const roles = interaction.guild.roles.cache
      .filter(role => role.id !== interaction.guild.id)
      .sort((a, b) => b.position - a.position)
      .map(role => `<@&${role.id}>`)
      .join(' ');
    const embed = new EmbedBuilder()
      .setColor(config.colors.embed)
      .setTitle(`Rôles de ${interaction.guild.name}`)
      .setDescription(roles.substring(0, 4000) || 'Aucun rôle personnalisé.')
      .setFooter({ text: `${interaction.guild.roles.cache.size - 1} rôles` });
    await interaction.reply({ embeds: [embed] });
  },
};