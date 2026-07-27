const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed } = require('../../utils/helpers');
const { guilds } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('toggleleave').setDescription('Activer ou désactiver les messages d\'au revoir')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
  async execute(interaction) {
    const g = guilds.getOrCreate(interaction.guild.id);
    const next = g.leave_enabled ? 0 : 1;
    guilds.update(interaction.guild.id, { leave_enabled: next });
    await interaction.reply({ embeds: [successEmbed(`Messages d'au revoir ${next ? 'activés' : 'désactivés'}.`)] });
  },
};
