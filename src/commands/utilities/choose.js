const { SlashCommandBuilder } = require('discord.js');
const { createEmbed, errorEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('choose')
    .setDescription('Choisir aléatoirement une option')
    .addStringOption(o => o.setName('options').setDescription('Options séparées par des virgules').setRequired(true)),
  async execute(interaction) {
    const options = interaction.options.getString('options').split(',').map(value => value.trim()).filter(Boolean);
    if (options.length < 2) return interaction.reply({ embeds: [errorEmbed('Ajoute au moins deux options séparées par des virgules.')], ephemeral: true });
    const choice = options[Math.floor(Math.random() * options.length)];
    await interaction.reply({ embeds: [createEmbed({ title: 'Choix aléatoire', description: `J’ai choisi : **${choice}**` })] });
  },
};