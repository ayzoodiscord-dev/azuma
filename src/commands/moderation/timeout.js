const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed, parseDuration } = require('../../utils/helpers');
const { logs } = require('../../database/queries');
const { sendModLog } = require('../../utils/logSender');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('timeout').setDescription('Mettre un membre en timeout')
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption(o => o.setName('membre').setDescription('Membre à timeout').setRequired(true))
    .addStringOption(o => o.setName('duree').setDescription('Durée ex: 10m, 1h, 1j').setRequired(true))
    .addStringOption(o => o.setName('raison').setDescription('Raison').setRequired(false)),
  async execute(interaction) {
    const member = interaction.options.getMember('membre');
    const durationStr = interaction.options.getString('duree');
    const reason = interaction.options.getString('raison') || 'Aucune raison';
    const ms = parseDuration(durationStr);
    if (!ms) return interaction.reply({ embeds: [errorEmbed('Format invalide. Utilise : 10m, 1h, 1j.')], ephemeral: true });
    if (!member) return interaction.reply({ embeds: [errorEmbed('Membre introuvable.')], ephemeral: true });
    if (!member.moderatable) return interaction.reply({ embeds: [errorEmbed('Je ne peux pas timeout ce membre.')], ephemeral: true });
    await member.timeout(ms, reason);
    logs.add(interaction.guild.id, 'TIMEOUT', interaction.user.id, member.id, reason, durationStr);
    await sendModLog(interaction.guild, 'TIMEOUT', interaction.user, member.user, `${reason} (${durationStr})`);
    await interaction.reply({ embeds: [successEmbed(`**${member.user.tag}** est en timeout pendant ${durationStr}.\nRaison : ${reason}`)] });
  },
};
