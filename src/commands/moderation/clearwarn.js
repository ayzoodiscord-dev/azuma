const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { warnings, logs } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('clearwarn').setDescription('Effacer tous les avertissements d\'un membre')
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(true)),
  async execute(interaction) {
    const member = interaction.options.getMember('membre');
    if (!member) return interaction.reply({ embeds: [errorEmbed('Membre introuvable.')], ephemeral: true });
    warnings.clear(interaction.guild.id, member.id);
    logs.add(interaction.guild.id, 'CLEARWARNS', interaction.user.id, member.id, null, null);
    await interaction.reply({ embeds: [successEmbed(`Tous les avertissements de **${member.user.tag}** ont été effacés.`)] });
  },
};
