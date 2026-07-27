const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('slap').setDescription('Giffler quelqu\'un')
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(true)),
  async execute(interaction) {
    const target = interaction.options.getMember('membre');
    await interaction.reply({ embeds: [createEmbed({ title: '👋 Gifle', description: `**${interaction.user.username}** gifle **${target.user.username}** !` })] });
  },
};
