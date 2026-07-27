const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('roulette').setDescription('Roulette simple')
    .addStringOption(o => o.setName('pari').setDescription('Pari : rouge, noir, pair, impair, ou un numéro 0-36').setRequired(true))
    .addIntegerOption(o => o.setName('mise').setDescription('Montant à miser').setRequired(true).setMinValue(1)),
  async execute(interaction) {
    const bet = interaction.options.getString('pari').toLowerCase();
    const amount = interaction.options.getInteger('mise');
    const number = Math.floor(Math.random() * 37);
    const red = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
    const color = number === 0 ? 'vert' : (red.includes(number) ? 'rouge' : 'noir');
    let win = false;
    if (['rouge', 'noir'].includes(bet) && bet === color) win = true;
    if (bet === 'pair' && number % 2 === 0 && number !== 0) win = true;
    if (bet === 'impair' && number % 2 === 1) win = true;
    if (!isNaN(parseInt(bet, 10)) && parseInt(bet, 10) === number) win = true;
    await interaction.reply({ embeds: [createEmbed({ title: 'Roulette', description: `La bille s'arrête sur **${number} ${color}**.\n${win ? '🎉 Tu gagnes !' : '💀 Tu perds.'}` })] });
  },
};
