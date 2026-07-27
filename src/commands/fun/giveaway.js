const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed, createEmbed } = require('../../utils/helpers');
const { giveaways } = require('../../database/queries');
const { parseDuration } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('giveaway').setDescription('Lancer un giveaway')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
    .addStringOption(o => o.setName('prix').setDescription('Prix').setRequired(true))
    .addStringOption(o => o.setName('duree').setDescription('Durée ex: 1h, 1j').setRequired(true))
    .addIntegerOption(o => o.setName('gagnants').setDescription('Nombre de gagnants').setRequired(false).setMinValue(1).setMaxValue(10)),
  async execute(interaction) {
    const prize = interaction.options.getString('prix');
    const durationStr = interaction.options.getString('duree');
    const winners = interaction.options.getInteger('gagnants') || 1;
    const ms = parseDuration(durationStr);
    if (!ms) return interaction.reply({ embeds: [errorEmbed('Durée invalide.')], ephemeral: true });
    const endsAt = Math.floor(Date.now() / 1000) + Math.floor(ms / 1000);
    const embed = createEmbed({ title: '🎉 Giveaway', description: `Prix : **${prize}**\nGagnants : **${winners}**\nSe termine : <t:${endsAt}:R>\n\nRéagis avec 🎉 pour participer !` });
    const msg = await interaction.reply({ embeds: [embed], fetchReply: true });
    await msg.react('🎉');
    giveaways.create(interaction.guild.id, interaction.channel.id, msg.id, prize, winners, endsAt);
  },
};
