const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require('discord.js');
const { successEmbed } = require('../../utils/helpers');
const { guilds } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('setmodlog').setDescription('Configurer le salon des logs de modération')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addChannelOption(o => o.setName('salon').setDescription('Salon').setRequired(true).addChannelTypes(ChannelType.GuildText)),
  async execute(interaction) {
    const channel = interaction.options.getChannel('salon');
    guilds.update(interaction.guild.id, { modlog_channel: channel.id, modlog_enabled: 1 });
    await interaction.reply({ embeds: [successEmbed(`Salon de modlogs configuré : <#${channel.id}>.`)] });
  },
};
