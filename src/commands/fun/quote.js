const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');
const { quote } = require('../../utils/api');

module.exports = {
  data: new SlashCommandBuilder().setName('quote').setDescription('Une citation inspirante'),
  async execute(interaction) {
    const q = await quote();
    await interaction.reply({ embeds: [createEmbed({ title: '💬 Citation', description: `"${q.text}"\n\n— *${q.author}*` })] });
  },
};
