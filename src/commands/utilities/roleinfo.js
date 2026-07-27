const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('roleinfo').setDescription('Informations sur un rôle')
    .addRoleOption(o => o.setName('role').setDescription('Rôle').setRequired(true)),
  async execute(interaction) {
    const role = interaction.options.getRole('role');
    const embed = new EmbedBuilder()
      .setColor(role.color || config.colors.primary)
      .setTitle(role.name)
      .addFields(
        { name: 'ID', value: role.id, inline: true },
        { name: 'Couleur', value: role.hexColor, inline: true },
        { name: 'Membres', value: `${role.members.size}`, inline: true },
        { name: 'Créé le', value: `<t:${Math.floor(role.createdTimestamp / 1000)}:R>`, inline: true },
        { name: 'Mentionnable', value: role.mentionable ? 'Oui' : 'Non', inline: true },
        { name: 'Affiché', value: role.hoist ? 'Oui' : 'Non', inline: true }
      );
    await interaction.reply({ embeds: [embed] });
  },
};
