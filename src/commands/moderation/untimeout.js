const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { logs } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('untimeout').setDescription('Retirer le timeout d\'un membre')
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(true))
    .addStringOption(o => o.setName('raison').setDescription('Raison').setRequired(false)),
  async execute(interaction) {
    const member = interaction.options.getMember('membre');
    const reason = interaction.options.getString('raison') || 'Aucune raison';
    if (!member) return interaction.reply({ embeds: [errorEmbed('Membre introuvable.')], ephemeral: true });
    await member.timeout(null, reason);
    logs.add(interaction.guild.id, 'UNTIMEOUT', interaction.user.id, member.id, reason, null);
    await interaction.reply({ embeds: [successEmbed(`Timeout retiré pour **${member.user.tag}**.`)] });
  },
};
