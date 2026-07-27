const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { users } = require('../../database/queries');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('balance').setDescription('Voir ton solde')
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(false)),
  async execute(interaction) {
    const target = interaction.options.getMember('membre') || interaction.member;
    const u = users.getOrCreate(target.id, interaction.guild.id);
    const embed = new EmbedBuilder()
      .setColor(config.colors.primary)
      .setTitle(`Portefeuille de ${target.user.username}`)
      .addFields(
        { name: 'Liquide', value: `${u.balance}€`, inline: true },
        { name: 'Banque', value: `${u.bank}€`, inline: true },
        { name: 'Total', value: `${u.balance + u.bank}€`, inline: true }
      );
    await interaction.reply({ embeds: [embed] });
  },
};
