const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { logs } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('nick').setDescription('Changer le pseudo d\'un membre')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageNicknames)
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(true))
    .addStringOption(o => o.setName('pseudo').setDescription('Nouveau pseudo (vide pour réinitialiser)').setRequired(false)),
  async execute(interaction) {
    const member = interaction.options.getMember('membre');
    const nick = interaction.options.getString('pseudo') || null;
    if (!member) return interaction.reply({ embeds: [errorEmbed('Membre introuvable.')], ephemeral: true });
    if (!member.manageable) return interaction.reply({ embeds: [errorEmbed('Impossible de modifier ce pseudo.')], ephemeral: true });
    await member.setNickname(nick);
    logs.add(interaction.guild.id, 'NICK', interaction.user.id, member.id, null, nick || 'reset');
    await interaction.reply({ embeds: [successEmbed(`Pseudo de **${member.user.tag}** mis à jour.`)] });
  },
};
