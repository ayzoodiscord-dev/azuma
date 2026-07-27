const { SlashCommandBuilder } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { users } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('withdraw').setDescription('Retirer de l\'argent de la banque')
    .addIntegerOption(o => o.setName('montant').setDescription('Montant ou 0 pour tout').setRequired(true).setMinValue(0)),
  async execute(interaction) {
    const u = users.getOrCreate(interaction.user.id, interaction.guild.id);
    let amount = interaction.options.getInteger('montant');
    if (amount === 0) amount = u.bank;
    if (amount > u.bank) return interaction.reply({ embeds: [errorEmbed('Tu n\'as pas assez à la banque.')], ephemeral: true });
    users.setBalance(interaction.user.id, interaction.guild.id, u.balance + amount);
    users.setBank(interaction.user.id, interaction.guild.id, u.bank - amount);
    await interaction.reply({ embeds: [successEmbed(`Tu as retiré **${amount}€** de la banque.`)] });
  },
};
