const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');
const { meme } = require('../../utils/api');

module.exports = {
  data: new SlashCommandBuilder().setName('meme').setDescription('Un meme au hasard'),
  async execute(interaction) {
    const m = await meme();
    await interaction.reply({ embeds: [createEmbed({ title: m.title, url: m.postLink, image: m.url })] });
  },
};
