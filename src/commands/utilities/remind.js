const { SlashCommandBuilder } = require('discord.js');
const { successEmbed, errorEmbed, parseDuration } = require('../../utils/helpers');
const { run } = require('../../database/db');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('remind').setDescription('Créer un rappel')
    .addStringOption(o => o.setName('duree').setDescription('Dans combien de temps ex: 10m, 1h').setRequired(true))
    .addStringOption(o => o.setName('message').setDescription('Message de rappel').setRequired(true)),
  async execute(interaction) {
    const duration = interaction.options.getString('duree');
    const message = interaction.options.getString('message');
    const ms = parseDuration(duration);
    if (!ms) return interaction.reply({ embeds: [errorEmbed('Format invalide.')], ephemeral: true });
    const remindAt = Math.floor((Date.now() + ms) / 1000);
    run('INSERT INTO reminders (user_id, channel_id, message, remind_at) VALUES (?, ?, ?, ?)', [interaction.user.id, interaction.channel.id, message, remindAt]);
    await interaction.reply({ embeds: [successEmbed(`Rappel programmé dans **${duration}**.`)] });
  },
};
