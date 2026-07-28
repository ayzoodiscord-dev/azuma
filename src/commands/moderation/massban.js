const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('massban')
    .setDescription('Bannir plusieurs utilisateurs avec leurs identifiants')
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
    .addStringOption(o => o.setName('identifiants').setDescription('IDs séparés par des espaces ou virgules').setRequired(true))
    .addStringOption(o => o.setName('raison').setDescription('Raison').setRequired(false)),
  async execute(interaction) {
    const reason = interaction.options.getString('raison') || 'Aucune raison';
    const ids = [...new Set(interaction.options.getString('identifiants').split(/[,\s]+/).filter(Boolean))];
    if (ids.length > 20) return interaction.reply({ embeds: [errorEmbed('Limite de 20 utilisateurs par commande.')], ephemeral: true });
    const results = await Promise.allSettled(ids.map(id => interaction.guild.members.ban(id, { reason })));
    const done = results.filter(r => r.status === 'fulfilled').length;
    await interaction.reply({ embeds: [successEmbed(`**${done}/${ids.length}** utilisateurs bannis.`)] });
  },
};