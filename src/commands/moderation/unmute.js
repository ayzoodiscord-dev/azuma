const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { guilds, logs } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('unmute').setDescription('Retirer le rôle muet d\'un membre')
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(true))
    .addStringOption(o => o.setName('raison').setDescription('Raison').setRequired(false)),
  async execute(interaction) {
    const member = interaction.options.getMember('membre');
    const reason = interaction.options.getString('raison') || 'Aucune raison';
    const config = guilds.getOrCreate(interaction.guild.id);
    if (!config.muterole) return interaction.reply({ embeds: [errorEmbed('Aucun rôle muet configuré.')], ephemeral: true });
    const role = interaction.guild.roles.cache.get(config.muterole);
    if (!role) return interaction.reply({ embeds: [errorEmbed('Rôle muet introuvable.')], ephemeral: true });
    await member.roles.remove(role, reason);
    logs.add(interaction.guild.id, 'UNMUTE', interaction.user.id, member.id, reason, null);
    await interaction.reply({ embeds: [successEmbed(`**${member.user.tag}** n'est plus muet.`)] });
  },
};
