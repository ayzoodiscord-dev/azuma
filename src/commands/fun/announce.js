const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { createEmbed, errorEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('announce')
    .setDescription('Publier une annonce dans un salon')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
    .addStringOption(o => o.setName('titre').setDescription('Titre').setRequired(true))
    .addStringOption(o => o.setName('message').setDescription('Contenu de l’annonce').setRequired(true))
    .addChannelOption(o => o.setName('salon').setDescription('Salon cible').setRequired(false)),
  async execute(interaction) {
    const channel = interaction.options.getChannel('salon') || interaction.channel;
    if (!channel.isTextBased()) return interaction.reply({ embeds: [errorEmbed('Ce salon ne permet pas les messages.')], ephemeral: true });
    const title = interaction.options.getString('titre');
    const message = interaction.options.getString('message');
    await channel.send({ embeds: [createEmbed({ title, description: message, footer: { text: `Annonce par ${interaction.user.tag}` } })] });
    await interaction.reply({ content: `Annonce envoyée dans <#${channel.id}>.`, ephemeral: true });
  },
};