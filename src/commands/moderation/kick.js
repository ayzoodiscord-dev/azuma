const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { logs } = require('../../database/queries');
const { sendModLog } = require('../../utils/logSender');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kick').setDescription('Expulser un membre du serveur')
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers)
    .addUserOption(o => o.setName('membre').setDescription('Membre à expulser').setRequired(true))
    .addStringOption(o => o.setName('raison').setDescription('Raison').setRequired(false)),
  async execute(interaction) {
    const member = interaction.options.getMember('membre');
    const reason = interaction.options.getString('raison') || 'Aucune raison';
    if (!member) return interaction.reply({ embeds: [errorEmbed('Membre introuvable.')], ephemeral: true });
    if (!member.kickable) return interaction.reply({ embeds: [errorEmbed('Je ne peux pas expulser ce membre.')], ephemeral: true });
    await member.kick(reason);
    logs.add(interaction.guild.id, 'KICK', interaction.user.id, member.id, reason, null);
    await sendModLog(interaction.guild, 'KICK', interaction.user, member.user, reason);
    await interaction.reply({ embeds: [successEmbed(`**${member.user.tag}** a été expulsé.\nRaison : ${reason}`)] });
  },
};
