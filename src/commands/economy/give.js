const { SlashCommandBuilder } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { users } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('give')
    .setDescription('Donner de l’argent à un membre')
    .addUserOption(o => o.setName('membre').setDescription('Destinataire').setRequired(true))
    .addIntegerOption(o => o.setName('montant').setDescription('Montant').setRequired(true).setMinValue(1)),
  async execute(interaction) {
    const target = interaction.options.getMember('membre');
    const amount = interaction.options.getInteger('montant');
    if (!target || target.id === interaction.user.id || target.user.bot) return interaction.reply({ embeds: [errorEmbed('Destinataire invalide.')], ephemeral: true });
    const sender = users.getOrCreate(interaction.user.id, interaction.guild.id);
    if (sender.balance < amount) return interaction.reply({ embeds: [errorEmbed('Tu n’as pas assez de liquide.')], ephemeral: true });
    const recipient = users.getOrCreate(target.id, interaction.guild.id);
    users.setBalance(interaction.user.id, interaction.guild.id, sender.balance - amount);
    users.setBalance(target.id, interaction.guild.id, recipient.balance + amount);
    await interaction.reply({ embeds: [successEmbed(`Tu as donné **${amount}€** à **${target.user.tag}**.`)] });
  },
};