const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('deletechannel')
    .setDescription('Supprimer un salon')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels)
    .addChannelOption(o => o.setName('salon').setDescription('Salon à supprimer').setRequired(true)),
  async execute(interaction) {
    const channel = interaction.options.getChannel('salon');
    if (!channel.deletable) return interaction.reply({ embeds: [errorEmbed('Je ne peux pas supprimer ce salon.')], ephemeral: true });
    await channel.delete(`Supprimé par ${interaction.user.tag}`);
    await interaction.reply({ embeds: [successEmbed(`Salon **${channel.name}** supprimé.`)] }).catch(() => {});
  },
};