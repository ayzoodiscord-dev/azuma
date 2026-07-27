const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require('discord.js');
const { successEmbed } = require('../../utils/helpers');
const { guilds } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('setlevelchannel').setDescription('Configurer le salon des annonces de niveau')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addChannelOption(o => o.setName('salon').setDescription('Salon').setRequired(true).addChannelTypes(ChannelType.GuildText)),
  async execute(interaction) {
    const channel = interaction.options.getChannel('salon');
    guilds.update(interaction.guild.id, { level_channel: channel.id });
    await interaction.reply({ embeds: [successEmbed(`Annonces de niveau configurées dans <#${channel.id}>.`)] });
  },
};
