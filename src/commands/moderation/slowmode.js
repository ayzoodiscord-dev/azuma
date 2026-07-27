const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('slowmode').setDescription('Configurer le mode lent d\'un salon')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels)
    .addIntegerOption(o => o.setName('secondes').setDescription('Secondes entre chaque message (0 pour désactiver)').setRequired(true).setMinValue(0).setMaxValue(21600)),
  async execute(interaction) {
    const seconds = interaction.options.getInteger('secondes');
    if (!interaction.channel.isTextBased()) return interaction.reply({ embeds: [errorEmbed('Commande utilisable uniquement dans un salon textuel.')], ephemeral: true });
    await interaction.channel.setRateLimitPerUser(seconds);
    await interaction.reply({ embeds: [successEmbed(`Mode lent configuré à **${seconds}** secondes.`)] });
  },
};
