const { SlashCommandBuilder } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { users } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('deposit').setDescription('Déposer de l\'argent à la banque')
    .addIntegerOption(o => o.setName('montant').setDescription('Montant ou 0 pour tout').setRequired(true).setMinValue(0)),
  async execute(interaction) {
    const u = users.getOrCreate(interaction.user.id, interaction.guild.id);
    let amount = interaction.options.getInteger('montant');
    if (amount === 0) amount = u.balance;
    if (amount > u.balance) return interaction.reply({ embeds: [errorEmbed('Tu n\'as pas assez de liquide.')], ephemeral: true });
    users.setBalance(interaction.user.id, interaction.guild.id, u.balance - amount);
    users.setBank(interaction.user.id, interaction.guild.id, u.bank + amount);
    await interaction.reply({ embeds: [successEmbed(`Tu as déposé **${amount}€** à la banque.`)] });
  },
};
