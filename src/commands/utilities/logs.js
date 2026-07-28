const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { logs } = require('../../database/queries');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('logs').setDescription('Voir les derniers logs du serveur')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addIntegerOption(o => o.setName('nombre').setDescription('Nombre de logs').setRequired(false).setMinValue(1).setMaxValue(25)),
  async execute(interaction) {
    const limit = interaction.options.getInteger('nombre') || 10;
    const rows = logs.recent(interaction.guild.id, limit);
    if (!rows.length) return interaction.reply({ content: 'Aucun log.', ephemeral: true });
    const embed = new EmbedBuilder()
      .setColor(config.colors.embed)
      .setTitle('Derniers logs')
      .setDescription(rows.map(l => `**${l.type}** • <t:${l.created_at}:R> • ${l.details || l.reason || 'Aucun détail'}`.substring(0, 100)).join('\n'));
    await interaction.reply({ embeds: [embed] });
  },
};
