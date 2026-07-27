const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { warnings, logs } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('unwarn').setDescription('Retirer un avertissement d\'un membre')
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(true))
    .addIntegerOption(o => o.setName('numero').setDescription('Numéro de l\'avertissement (1, 2...)').setRequired(true)),
  async execute(interaction) {
    const member = interaction.options.getMember('membre');
    const num = interaction.options.getInteger('numero');
    if (!member) return interaction.reply({ embeds: [errorEmbed('Membre introuvable.')], ephemeral: true });
    const rows = warnings.get(interaction.guild.id, member.id);
    if (num < 1 || num > rows.length) return interaction.reply({ embeds: [errorEmbed('Numéro invalide.')], ephemeral: true });
    const warn = rows[num - 1];
    warnings.remove(warn.id);
    logs.add(interaction.guild.id, 'UNWARN', interaction.user.id, member.id, null, `Avertissement #${num} supprimé`);
    await interaction.reply({ embeds: [successEmbed(`Avertissement #${num} de **${member.user.tag}** retiré.`)] });
  },
};
