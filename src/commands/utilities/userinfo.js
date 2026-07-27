const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('userinfo').setDescription('Informations sur un utilisateur')
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(false)),
  async execute(interaction) {
    const member = interaction.options.getMember('membre') || interaction.member;
    const embed = new EmbedBuilder()
      .setColor(config.colors.primary)
      .setTitle(member.user.tag)
      .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
      .addFields(
        { name: 'ID', value: member.id, inline: true },
        { name: 'Compte créé', value: `<t:${Math.floor(member.user.createdTimestamp / 1000)}:R>`, inline: true },
        { name: 'Rejoint', value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:R>`, inline: true },
        { name: 'Rôles', value: member.roles.cache.map(r => `<@&${r.id}>`).slice(0, 10).join(' ') || 'Aucun' }
      );
    await interaction.reply({ embeds: [embed] });
  },
};
