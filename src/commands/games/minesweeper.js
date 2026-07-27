const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder().setName('minesweeper').setDescription('Démineur caché'),
  async execute(interaction) {
    const size = 5, mines = 5;
    const grid = Array(size * size).fill(false);
    for (let i = 0; i < mines; i++) grid[i] = true;
    grid.sort(() => Math.random() - 0.5);
    const getCount = idx => {
      let c = 0;
      const x = idx % size, y = Math.floor(idx / size);
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && nx < size && ny >= 0 && ny < size && grid[ny * size + nx]) c++;
      }
      return c;
    };
    const lines = [];
    for (let y = 0; y < size; y++) {
      const line = [];
      for (let x = 0; x < size; x++) line.push(`||${grid[y * size + x] ? '💣' : getCount(y * size + x)}||`);
      lines.push(line.join(' '));
    }
    await interaction.reply({ embeds: [createEmbed({ title: 'Démineur', description: `Trouve les 💣 !\n\n${lines.join('\n')}` })] });
  },
};
