const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { warnings, logs } = require('../../database/queries');
const { sendModLog } = require('../../utils/logSender');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('warn').setDescription('Avertir un membre')
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption(o => o.setName('membre').setDescription('Membre à avertir').setRequired(true))
    .addStringOption(o => o.setName('raison').setDescription('Raison').setRequired(true)),
  async execute(interaction) {
    const member = interaction.options.getMember('membre');
    const reason = interaction.options.getString('raison');
    if (!member) return interaction.reply({ embeds: [errorEmbed('Membre introuvable.')], ephemeral: true });
    warnings.add(interaction.guild.id, member.id, interaction.user.id, reason);
    const count = warnings.count(interaction.guild.id, member.id);
    logs.add(interaction.guild.id, 'WARN', interaction.user.id, member.id, reason, null);
    await sendModLog(interaction.guild, 'WARN', interaction.user, member.user, reason);
    await interaction.reply({ embeds: [successEmbed(`**${member.user.tag}** a été averti.\nRaison : ${reason}\nTotal : ${count} avertissements.`)] });
  },
};
