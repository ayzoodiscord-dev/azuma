const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('hug').setDescription('Faire un câlin à quelqu\'un')
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(true)),
  async execute(interaction) {
    const target = interaction.options.getMember('membre');
    await interaction.reply({ embeds: [createEmbed({ title: '🤗 Câlin', description: `**${interaction.user.username}** fait un câlin à **${target.user.username}** !` })] });
  },
};
