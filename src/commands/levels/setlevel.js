const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed, xpForLevel } = require('../../utils/helpers');
const { users } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('setlevel').setDescription('Définir le niveau d\'un membre')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(true))
    .addIntegerOption(o => o.setName('niveau').setDescription('Niveau').setRequired(true).setMinValue(0)),
  async execute(interaction) {
    const member = interaction.options.getMember('membre');
    const level = interaction.options.getInteger('niveau');
    if (!member) return interaction.reply({ embeds: [errorEmbed('Membre introuvable.')], ephemeral: true });
    const xp = xpForLevel(level);
    users.setLevel(member.id, interaction.guild.id, level);
    users.setXp(member.id, interaction.guild.id, xp);
    await interaction.reply({ embeds: [successEmbed(`Niveau de **${member.user.tag}** défini à **${level}**.`)] });
  },
};
