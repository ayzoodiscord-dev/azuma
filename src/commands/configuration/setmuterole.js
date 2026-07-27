const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { guilds } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('setmuterole').setDescription('Configurer le rôle muet')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addRoleOption(o => o.setName('role').setDescription('Rôle muet').setRequired(true)),
  async execute(interaction) {
    const role = interaction.options.getRole('role');
    if (role.position >= interaction.guild.members.me.roles.highest.position) return interaction.reply({ embeds: [errorEmbed('Ce rôle est au-dessus de mon rôle.')], ephemeral: true });
    guilds.update(interaction.guild.id, { muterole: role.id });
    await interaction.reply({ embeds: [successEmbed(`Rôle muet configuré : <@&${role.id}>.`)] });
  },
};
