const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder().setName('support').setDescription('Obtenir de l\'aide'),
  async execute(interaction) {
    await interaction.reply({ embeds: [createEmbed({ title: 'Support', description: 'Utilise **/help** pour voir toutes les commandes.\nAssure-toi que le bot a les permissions nécessaires et que les commandes slash ont été déployées.' })] });
  },
};
