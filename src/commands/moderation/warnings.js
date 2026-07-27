const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { errorEmbed } = require('../../utils/helpers');
const { warnings } = require('../../database/queries');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('warnings').setDescription('Voir les avertissements d\'un membre')
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(true)),
  async execute(interaction) {
    const member = interaction.options.getMember('membre');
    if (!member) return interaction.reply({ embeds: [errorEmbed('Membre introuvable.')], ephemeral: true });
    const rows = warnings.get(interaction.guild.id, member.id);
    if (!rows.length) return interaction.reply({ embeds: [errorEmbed('Aucun avertissement.')], ephemeral: true });
    const embed = new EmbedBuilder()
      .setColor(config.colors.warning)
      .setTitle(`Avertissements de ${member.user.tag}`)
      .setDescription(rows.map((w, i) => `**#${i + 1}** • <@${w.moderator_id}> • ${w.reason} • <t:${w.created_at}:R>`).join('\n'));
    await interaction.reply({ embeds: [embed] });
  },
};
