const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');
const { fact } = require('../../utils/api');

module.exports = {
  data: new SlashCommandBuilder().setName('fact').setDescription('Un fait aléatoire'),
  async execute(interaction) {
    const f = await fact();
    await interaction.reply({ embeds: [createEmbed({ title: '💡 Le saviez-vous ?', description: f })] });
  },
};
