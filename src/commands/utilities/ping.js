const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder().setName('ping').setDescription('Latence du bot'),
  async execute(interaction) {
    const reply = await interaction.deferReply({ fetchReply: true });
    const latency = reply.createdTimestamp - interaction.createdTimestamp;
    const api = interaction.client.ws.ping;
    await interaction.editReply({ embeds: [createEmbed({ title: 'Pong !', description: `Latence bot : **${latency}ms**\nLatence API : **${api}ms**` })] });
  },
};
