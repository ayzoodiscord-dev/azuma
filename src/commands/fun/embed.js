const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('embed').setDescription('Envoyer un embed personnalisé')
    .addStringOption(o => o.setName('titre').setDescription('Titre').setRequired(true))
    .addStringOption(o => o.setName('description').setDescription('Description').setRequired(true))
    .addStringOption(o => o.setName('couleur').setDescription('Couleur hex ex: #5865F2').setRequired(false)),
  async execute(interaction) {
    const title = interaction.options.getString('titre');
    const description = interaction.options.getString('description');
    const color = parseInt(interaction.options.getString('couleur')?.replace('#', '') || '5865F2', 16);
    await interaction.reply({ embeds: [createEmbed({ title, description, color })] });
  },
};
