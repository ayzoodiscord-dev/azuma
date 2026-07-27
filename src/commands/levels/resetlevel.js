const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { users } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('resetlevel').setDescription('Réinitialiser le niveau d\'un membre')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(true)),
  async execute(interaction) {
    const member = interaction.options.getMember('membre');
    if (!member) return interaction.reply({ embeds: [errorEmbed('Membre introuvable.')], ephemeral: true });
    users.resetUser(member.id, interaction.guild.id);
    await interaction.reply({ embeds: [successEmbed(`Niveau de **${member.user.tag}** réinitialisé.`)] });
  },
};
