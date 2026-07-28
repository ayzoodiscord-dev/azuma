const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder().setName('membercount').setDescription('Compter les membres du serveur'),
  async execute(interaction) {
    const humans = interaction.guild.members.cache.filter(member => !member.user.bot).size;
    const bots = interaction.guild.members.cache.filter(member => member.user.bot).size;
    await interaction.reply({ embeds: [createEmbed({ title: 'Membres du serveur', fields: [{ name: 'Total', value: `${interaction.guild.memberCount}`, inline: true }, { name: 'Humains en cache', value: `${humans}`, inline: true }, { name: 'Bots en cache', value: `${bots}`, inline: true }] })] });
  },
};