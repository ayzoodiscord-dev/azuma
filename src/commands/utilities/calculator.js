const { SlashCommandBuilder } = require('discord.js');
const { createEmbed, errorEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('calculator')
    .setDescription('Calculer une expression mathématique simple')
    .addStringOption(o => o.setName('expression').setDescription('Exemple : 15 * (4 + 2)').setRequired(true)),
  async execute(interaction) {
    const expression = interaction.options.getString('expression').trim();
    if (!/^[\d\s+\-*/().%]+$/.test(expression) || expression.length > 100) {
      return interaction.reply({ embeds: [errorEmbed('Expression invalide. Utilise uniquement des nombres et les opérateurs + - * / % ( ).')], ephemeral: true });
    }
    try {
      const result = Function(`"use strict"; return (${expression})`)();
      if (!Number.isFinite(result)) throw new Error('invalid');
      await interaction.reply({ embeds: [createEmbed({ title: 'Calculatrice', fields: [{ name: 'Expression', value: `\`${expression}\`` }, { name: 'Résultat', value: `**${result}**` }] })] });
    } catch {
      await interaction.reply({ embeds: [errorEmbed('Impossible de calculer cette expression.')], ephemeral: true });
    }
  },
};