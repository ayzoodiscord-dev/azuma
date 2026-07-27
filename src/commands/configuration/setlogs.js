const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require('discord.js');
const { successEmbed } = require('../../utils/helpers');
const { guilds } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('setlogs').setDescription('Configurer le salon des logs')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addChannelOption(o => o.setName('salon').setDescription('Salon des logs').setRequired(true).addChannelTypes(ChannelType.GuildText)),
  async execute(interaction) {
    const channel = interaction.options.getChannel('salon');
    guilds.update(interaction.guild.id, { log_channel: channel.id, log_enabled: 1 });
    await interaction.reply({ embeds: [successEmbed(`Salon de logs configuré : <#${channel.id}>.`)] });
  },
};
