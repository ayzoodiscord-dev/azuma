const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { sendModLog } = require('../../utils/logSender');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('softban')
    .setDescription('Bannir puis débannir un membre pour supprimer ses messages')
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(true))
    .addStringOption(o => o.setName('raison').setDescription('Raison').setRequired(false)),
  async execute(interaction) {
    const member = interaction.options.getMember('membre');
    const reason = interaction.options.getString('raison') || 'Aucune raison';
    if (!member || !member.bannable) return interaction.reply({ embeds: [errorEmbed('Je ne peux pas softban ce membre.')], ephemeral: true });
    await member.ban({ deleteMessageSeconds: 604800, reason });
    await interaction.guild.members.unban(member.id, reason);
    await sendModLog(interaction.guild, 'SOFTBAN', interaction.user, member.user, reason);
    await interaction.reply({ embeds: [successEmbed(`**${member.user.tag}** a été softban.`)] });
  },
};