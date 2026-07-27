const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed } = require('../../utils/helpers');
const { guilds } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('togglelevel').setDescription('Activer ou désactiver le système de niveaux')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
  async execute(interaction) {
    const g = guilds.getOrCreate(interaction.guild.id);
    const next = g.level_enabled ? 0 : 1;
    guilds.update(interaction.guild.id, { level_enabled: next });
    await interaction.reply({ embeds: [successEmbed(`Système de niveaux ${next ? 'activé' : 'désactivé'}.`)] });
  },
};
