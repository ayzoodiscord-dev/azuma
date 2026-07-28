const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('clearuser')
    .setDescription('Supprimer les derniers messages d’un membre')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(true))
    .addIntegerOption(o => o.setName('nombre').setDescription('Nombre de messages').setRequired(true).setMinValue(1).setMaxValue(100)),
  async execute(interaction) {
    const member = interaction.options.getMember('membre');
    const amount = interaction.options.getInteger('nombre');
    if (!member) return interaction.reply({ embeds: [errorEmbed('Membre introuvable.')], ephemeral: true });
    await interaction.deferReply({ ephemeral: true });
    const messages = await interaction.channel.messages.fetch({ limit: 100 });
    const selected = messages.filter(m => m.author.id === member.id).first(amount);
    const deleted = await interaction.channel.bulkDelete(selected, true);
    await interaction.editReply({ embeds: [successEmbed(`${deleted.size} messages de **${member.user.tag}** supprimés.`)] });
  },
};