const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { logs } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('purge').setDescription('Supprimer un nombre de messages')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
    .addIntegerOption(o => o.setName('nombre').setDescription('Nombre de messages (1-100)').setRequired(true).setMinValue(1).setMaxValue(100))
    .addUserOption(o => o.setName('membre').setDescription('Filtrer par membre').setRequired(false)),
  async execute(interaction) {
    const amount = interaction.options.getInteger('nombre');
    const member = interaction.options.getMember('membre');
    await interaction.deferReply({ ephemeral: true });
    const messages = await interaction.channel.messages.fetch({ limit: amount });
    const toDelete = member ? messages.filter(m => m.author.id === member.id) : messages;
    const deleted = await interaction.channel.bulkDelete(toDelete, true).catch(() => null);
    if (!deleted) return interaction.editReply({ embeds: [errorEmbed('Impossible de supprimer les messages.')] });
    logs.add(interaction.guild.id, 'PURGE', interaction.user.id, member?.id || null, null, `${deleted.size} messages supprimés`);
    await interaction.editReply({ embeds: [successEmbed(`${deleted.size} messages supprimés.`)] });
  },
};
