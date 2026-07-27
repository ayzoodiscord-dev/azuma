const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed, xpForLevel } = require('../../utils/helpers');
const { users } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('addxp').setDescription('Ajouter de l\'XP à un membre')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(true))
    .addIntegerOption(o => o.setName('xp').setDescription('Quantité').setRequired(true).setMinValue(1)),
  async execute(interaction) {
    const member = interaction.options.getMember('membre');
    const amount = interaction.options.getInteger('xp');
    if (!member) return interaction.reply({ embeds: [errorEmbed('Membre introuvable.')], ephemeral: true });
    const u = users.getOrCreate(member.id, interaction.guild.id);
    const newXp = u.xp + amount;
    users.setXp(member.id, interaction.guild.id, newXp);
    let newLevel = u.level;
    while (newXp >= xpForLevel(newLevel + 1)) newLevel++;
    if (newLevel !== u.level) users.setLevel(member.id, interaction.guild.id, newLevel);
    await interaction.reply({ embeds: [successEmbed(`**${member.user.tag}** a reçu **${amount}** XP.\nNiveau actuel : **${newLevel}**.`)] });
  },
};
