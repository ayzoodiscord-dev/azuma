const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('createchannel')
    .setDescription('Créer un salon texte')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels)
    .addStringOption(o => o.setName('nom').setDescription('Nom du salon').setRequired(true))
    .addChannelOption(o => o.setName('categorie').setDescription('Catégorie parente').setRequired(false).addChannelTypes(ChannelType.GuildCategory)),
  async execute(interaction) {
    const name = interaction.options.getString('nom').toLowerCase().replace(/\s+/g, '-');
    const parent = interaction.options.getChannel('categorie');
    const channel = await interaction.guild.channels.create({ name, type: ChannelType.GuildText, parent: parent?.id });
    await interaction.reply({ embeds: [successEmbed(`Salon créé : <#${channel.id}>.`)] });
  },
};