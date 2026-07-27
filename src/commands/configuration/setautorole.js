const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { guilds } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('setautorole').setDescription('Configurer le rôle automatique à l\'arrivée')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addRoleOption(o => o.setName('role').setDescription('Rôle automatique').setRequired(true)),
  async execute(interaction) {
    const role = interaction.options.getRole('role');
    if (role.position >= interaction.guild.members.me.roles.highest.position) return interaction.reply({ embeds: [errorEmbed('Ce rôle est au-dessus de mon rôle.')], ephemeral: true });
    guilds.update(interaction.guild.id, { autorole: role.id });
    await interaction.reply({ embeds: [successEmbed(`Rôle automatique configuré : <@&${role.id}>.`)] });
  },
};
