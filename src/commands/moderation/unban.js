const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { sendModLog } = require('../../utils/logSender');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('unban')
    .setDescription('Débannir un utilisateur avec son identifiant')
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
    .addStringOption(o => o.setName('identifiant').setDescription('Identifiant Discord').setRequired(true))
    .addStringOption(o => o.setName('raison').setDescription('Raison').setRequired(false)),
  async execute(interaction) {
    const id = interaction.options.getString('identifiant').trim();
    const reason = interaction.options.getString('raison') || 'Aucune raison';
    if (!/^\d{15,25}$/.test(id)) return interaction.reply({ embeds: [errorEmbed('Identifiant Discord invalide.')], ephemeral: true });
    try {
      const ban = await interaction.guild.bans.fetch(id);
      await interaction.guild.members.unban(id, reason);
      await sendModLog(interaction.guild, 'UNBAN', interaction.user, ban.user, reason);
      await interaction.reply({ embeds: [successEmbed(`**${ban.user.tag}** a été débanni.`)] });
    } catch {
      await interaction.reply({ embeds: [errorEmbed('Cet utilisateur n’est pas banni ou son identifiant est introuvable.')], ephemeral: true });
    }
  },
};