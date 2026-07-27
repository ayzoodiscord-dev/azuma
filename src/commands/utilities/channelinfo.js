const { SlashCommandBuilder, EmbedBuilder, ChannelType } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('channelinfo').setDescription('Informations sur un salon')
    .addChannelOption(o => o.setName('salon').setDescription('Salon').setRequired(false)),
  async execute(interaction) {
    const channel = interaction.options.getChannel('salon') || interaction.channel;
    const embed = new EmbedBuilder()
      .setColor(config.colors.primary)
      .setTitle(channel.name)
      .addFields(
        { name: 'ID', value: channel.id, inline: true },
        { name: 'Type', value: channel.type.toString(), inline: true },
        { name: 'Créé le', value: `<t:${Math.floor(channel.createdTimestamp / 1000)}:R>`, inline: true },
        { name: 'Sujet', value: channel.topic?.substring(0, 1024) || 'Aucun' }
      );
    await interaction.reply({ embeds: [embed] });
  },
};
