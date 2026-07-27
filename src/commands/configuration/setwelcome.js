const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { guilds } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('setwelcome').setDescription('Configurer le salon et message de bienvenue')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addChannelOption(o => o.setName('salon').setDescription('Salon de bienvenue').setRequired(true).addChannelTypes(ChannelType.GuildText))
    .addStringOption(o => o.setName('message').setDescription('Message ({user}, {server}, {membercount})').setRequired(false)),
  async execute(interaction) {
    const channel = interaction.options.getChannel('salon');
    const message = interaction.options.getString('message');
    guilds.update(interaction.guild.id, { welcome_channel: channel.id });
    if (message) guilds.update(interaction.guild.id, { welcome_message: message });
    guilds.update(interaction.guild.id, { welcome_enabled: 1 });
    await interaction.reply({ embeds: [successEmbed(`Bienvenue configurée dans <#${channel.id}>.`)] });
  },
};
