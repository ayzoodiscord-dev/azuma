const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed } = require('../../utils/helpers');
const { guilds } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('togglemodlog').setDescription('Activer ou désactiver les logs de modération')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
  async execute(interaction) {
    const g = guilds.getOrCreate(interaction.guild.id);
    const next = g.modlog_enabled ? 0 : 1;
    guilds.update(interaction.guild.id, { modlog_enabled: next });
    await interaction.reply({ embeds: [successEmbed(`Logs de modération ${next ? 'activés' : 'désactivés'}.`)] });
  },
};
