const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ship')
    .setDescription('Calculer la compatibilité entre deux membres')
    .addUserOption(o => o.setName('premier').setDescription('Premier membre').setRequired(true))
    .addUserOption(o => o.setName('second').setDescription('Second membre').setRequired(true)),
  async execute(interaction) {
    const first = interaction.options.getUser('premier');
    const second = interaction.options.getUser('second');
    const score = first.id === second.id ? 100 : Math.floor(Math.random() * 101);
    const hearts = '❤️'.repeat(Math.max(1, Math.ceil(score / 20)));
    await interaction.reply({ embeds: [createEmbed({ title: 'Compatibilité', description: `**${first.username}** + **${second.username}**\n\n${hearts}\n\nScore : **${score}%**` })] });
  },
};