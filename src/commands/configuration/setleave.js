const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require('discord.js');
const { successEmbed } = require('../../utils/helpers');
const { guilds } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('setleave').setDescription('Configurer le salon et message d\'au revoir')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addChannelOption(o => o.setName('salon').setDescription('Salon de départ').setRequired(true).addChannelTypes(ChannelType.GuildText))
    .addStringOption(o => o.setName('message').setDescription('Message ({user}, {server}, {membercount})').setRequired(false)),
  async execute(interaction) {
    const channel = interaction.options.getChannel('salon');
    const message = interaction.options.getString('message');
    guilds.update(interaction.guild.id, { leave_channel: channel.id });
    if (message) guilds.update(interaction.guild.id, { leave_message: message });
    guilds.update(interaction.guild.id, { leave_enabled: 1 });
    await interaction.reply({ embeds: [successEmbed(`Message d'au revoir configuré dans <#${channel.id}>.`)] });
  },
};
