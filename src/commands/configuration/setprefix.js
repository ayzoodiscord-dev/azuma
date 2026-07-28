const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { guilds } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('setprefix')
    .setDescription('Définir le préfixe des anciennes commandes')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addStringOption(o => o.setName('prefixe').setDescription('Un à trois caractères').setRequired(true).setMaxLength(3)),
  async execute(interaction) {
    const prefix = interaction.options.getString('prefixe').trim();
    if (!prefix || /\s/.test(prefix)) return interaction.reply({ embeds: [errorEmbed('Le préfixe ne peut pas contenir d’espace.')], ephemeral: true });
    guilds.update(interaction.guild.id, { prefix });
    await interaction.reply({ embeds: [successEmbed(`Préfixe configuré sur \`${prefix}\`.`)] });
  },
};