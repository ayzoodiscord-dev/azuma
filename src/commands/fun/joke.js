const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');
const { joke } = require('../../utils/api');

module.exports = {
  data: new SlashCommandBuilder().setName('joke').setDescription('Une blague au hasard'),
  async execute(interaction) {
    const j = await joke();
    await interaction.reply({ embeds: [createEmbed({ title: '😂 Blague', description: `${j.setup}\n\n||${j.delivery}||` })] });
  },
};
