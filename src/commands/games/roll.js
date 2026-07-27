const { SlashCommandBuilder } = require('discord.js');
const { successEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('roll').setDescription('Lancer un dé')
    .addIntegerOption(o => o.setName('faces').setDescription('Nombre de faces').setRequired(false).setMinValue(2).setMaxValue(1000)),
  async execute(interaction) {
    const faces = interaction.options.getInteger('faces') || 6;
    const result = Math.floor(Math.random() * faces) + 1;
    await interaction.reply({ embeds: [successEmbed(`🎲 Tu as lancé un dé à **${faces}** faces et obtenu **${result}**.`)] });
  },
};
