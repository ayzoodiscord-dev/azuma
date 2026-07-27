const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder().setName('slots').setDescription('Machine à sous'),
  async execute(interaction) {
    const symbols = ['🍒', '🍋', '🍇', '🔔', '💎', '7️⃣'];
    const roll = () => symbols[Math.floor(Math.random() * symbols.length)];
    const result = [roll(), roll(), roll()];
    const win = result.every(s => s === result[0]);
    await interaction.reply({ embeds: [createEmbed({ title: 'Machine à sous', description: `[ ${result.join(' | ')} ]\n${win ? '🎉 JACKPOT !' : 'Retente ta chance !'}` })] });
  },
};
