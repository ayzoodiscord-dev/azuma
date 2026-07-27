const { SlashCommandBuilder } = require('discord.js');
const { formatDuration } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder().setName('uptime').setDescription('Temps de fonctionnement du bot'),
  async execute(interaction) {
    const uptime = Date.now() - interaction.client.readyTimestamp;
    await interaction.reply({ content: `⏱️ En ligne depuis **${formatDuration(uptime)}**.` });
  },
};
