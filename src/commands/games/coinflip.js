const { SlashCommandBuilder } = require('discord.js');
const { successEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('coinflip').setDescription('Pile ou face'),
  async execute(interaction) {
    const result = Math.random() < 0.5 ? 'Pile' : 'Face';
    await interaction.reply({ embeds: [successEmbed(`🪙 La pièce est tombée sur **${result}**.`)] });
  },
};
