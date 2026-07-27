const { SlashCommandBuilder } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { users } = require('../../database/queries');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('pay').setDescription('Payer un membre')
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(true))
    .addIntegerOption(o => o.setName('montant').setDescription('Montant').setRequired(true).setMinValue(1)),
  async execute(interaction) {
    const target = interaction.options.getMember('membre');
    const amount = interaction.options.getInteger('montant');
    if (!target) return interaction.reply({ embeds: [errorEmbed('Membre introuvable.')], ephemeral: true });
    const u = users.getOrCreate(interaction.user.id, interaction.guild.id);
    if (u.balance < amount) return interaction.reply({ embeds: [errorEmbed('Tu n\'as pas assez d\'argent.')], ephemeral: true });
    const t = users.getOrCreate(target.id, interaction.guild.id);
    users.setBalance(interaction.user.id, interaction.guild.id, u.balance - amount);
    users.setBalance(target.id, interaction.guild.id, t.balance + amount);
    await interaction.reply({ embeds: [successEmbed(`Tu as payé **${amount}€** à **${target.user.tag}**.`)] });
  },
};
