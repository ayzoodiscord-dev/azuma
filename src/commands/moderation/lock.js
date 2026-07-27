const { SlashCommandBuilder, PermissionFlagsBits, PermissionFlagsBits: PB } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { logs } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('lock').setDescription('Vérrouiller un salon')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels)
    .addChannelOption(o => o.setName('salon').setDescription('Salon à verrouiller').setRequired(false)),
  async execute(interaction) {
    const channel = interaction.options.getChannel('salon') || interaction.channel;
    if (!channel.isTextBased()) return interaction.reply({ embeds: [errorEmbed('Salon invalide.')], ephemeral: true });
    await channel.permissionOverwrites.edit(channel.guild.roles.everyone, { SendMessages: false });
    logs.add(interaction.guild.id, 'LOCK', interaction.user.id, null, null, channel.id);
    await interaction.reply({ embeds: [successEmbed(`Salon <#${channel.id}> verrouillé.`)] });
  },
};
