const { SlashCommandBuilder, EmbedBuilder, version: djsVersion } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder().setName('botinfo').setDescription('Informations sur le bot'),
  async execute(interaction) {
    const client = interaction.client;
    const embed = new EmbedBuilder()
      .setColor(config.colors.primary)
      .setTitle(client.user.tag)
      .setThumbnail(client.user.displayAvatarURL())
      .addFields(
        { name: 'ID', value: client.user.id, inline: true },
        { name: 'Discord.js', value: djsVersion, inline: true },
        { name: 'Node.js', value: process.version, inline: true },
        { name: 'Serveurs', value: `${client.guilds.cache.size}`, inline: true },
        { name: 'Utilisateurs', value: `${client.users.cache.size}`, inline: true },
        { name: 'Commandes', value: `${client.commands.size}`, inline: true }
      );
    await interaction.reply({ embeds: [embed] });
  },
};
