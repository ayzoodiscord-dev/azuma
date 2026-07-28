const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder().setName('stats').setDescription('Voir les statistiques détaillées du serveur'),
  async execute(interaction) {
    const guild = interaction.guild;
    const text = guild.channels.cache.filter(c => c.isTextBased()).size;
    const voice = guild.channels.cache.filter(c => c.isVoiceBased()).size;
    const bots = guild.members.cache.filter(m => m.user.bot).size;
    const embed = new EmbedBuilder()
      .setColor(config.colors.embed)
      .setTitle(`Statistiques de ${guild.name}`)
      .addFields(
        { name: 'Membres', value: `${guild.memberCount}`, inline: true },
        { name: 'Humains', value: `${guild.memberCount - bots}`, inline: true },
        { name: 'Bots', value: `${bots}`, inline: true },
        { name: 'Salons texte', value: `${text}`, inline: true },
        { name: 'Salons vocaux', value: `${voice}`, inline: true },
        { name: 'Boosts', value: `${guild.premiumSubscriptionCount || 0}`, inline: true },
        { name: 'Niveau de vérification', value: `${guild.verificationLevel}`, inline: true },
        { name: 'Création', value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:D>`, inline: true },
      );
    await interaction.reply({ embeds: [embed] });
  },
};