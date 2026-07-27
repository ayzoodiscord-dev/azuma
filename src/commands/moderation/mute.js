const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { guilds, logs } = require('../../database/queries');
const { sendModLog } = require('../../utils/logSender');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mute').setDescription('Rendre muet un membre avec le rôle muet')
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(true))
    .addStringOption(o => o.setName('raison').setDescription('Raison').setRequired(false)),
  async execute(interaction) {
    const member = interaction.options.getMember('membre');
    const reason = interaction.options.getString('raison') || 'Aucune raison';
    const config = guilds.getOrCreate(interaction.guild.id);
    if (!config.muterole) return interaction.reply({ embeds: [errorEmbed('Aucun rôle muet configuré. Utilise /setmuterole.')], ephemeral: true });
    const role = interaction.guild.roles.cache.get(config.muterole);
    if (!role) return interaction.reply({ embeds: [errorEmbed('Rôle muet introuvable.')], ephemeral: true });
    await member.roles.add(role, reason);
    logs.add(interaction.guild.id, 'MUTE', interaction.user.id, member.id, reason, null);
    await sendModLog(interaction.guild, 'MUTE', interaction.user, member.user, reason);
    await interaction.reply({ embeds: [successEmbed(`**${member.user.tag}** a été rendu muet.`)] });
  },
};
