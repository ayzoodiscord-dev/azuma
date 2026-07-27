const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { logs } = require('../../database/queries');
const { sendModLog } = require('../../utils/logSender');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban').setDescription('Bannir un membre du serveur')
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
    .addUserOption(o => o.setName('membre').setDescription('Membre à bannir').setRequired(true))
    .addStringOption(o => o.setName('raison').setDescription('Raison du bannissement').setRequired(false)),
  async execute(interaction) {
    const member = interaction.options.getMember('membre');
    const reason = interaction.options.getString('raison') || 'Aucune raison';
    if (!member) return interaction.reply({ embeds: [errorEmbed('Membre introuvable.')], ephemeral: true });
    if (!member.bannable) return interaction.reply({ embeds: [errorEmbed('Je ne peux pas bannir ce membre.')], ephemeral: true });
    await member.ban({ reason });
    logs.add(interaction.guild.id, 'BAN', interaction.user.id, member.id, reason, null);
    await sendModLog(interaction.guild, 'BAN', interaction.user, member.user, reason);
    await interaction.reply({ embeds: [successEmbed(`**${member.user.tag}** a été banni.\nRaison : ${reason}`)] });
  },
};
