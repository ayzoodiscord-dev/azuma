const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { EmbedBuilder } = require('discord.js');
const { guilds } = require('../../database/queries');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder().setName('levelsettings').setDescription('Paramètres du système de niveaux').setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
  async execute(interaction) {
    const g = guilds.getOrCreate(interaction.guild.id);
    const embed = new EmbedBuilder()
      .setColor(config.colors.primary)
      .setTitle('Paramètres de niveaux')
      .addFields(
        { name: 'Activé', value: g.level_enabled ? 'Oui' : 'Non', inline: true },
        { name: 'Salon d\'annonce', value: g.level_channel ? `<#${g.level_channel}>` : 'Désactivé', inline: true }
      );
    await interaction.reply({ embeds: [embed] });
  },
};
