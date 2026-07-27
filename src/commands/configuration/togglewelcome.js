const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { guilds } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('togglewelcome').setDescription('Activer ou désactiver les messages de bienvenue')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
  async execute(interaction) {
    const g = guilds.getOrCreate(interaction.guild.id);
    const next = g.welcome_enabled ? 0 : 1;
    guilds.update(interaction.guild.id, { welcome_enabled: next });
    await interaction.reply({ embeds: [successEmbed(`Messages de bienvenue ${next ? 'activés' : 'désactivés'}.`)] });
  },
};
