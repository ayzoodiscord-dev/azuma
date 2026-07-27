const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('say').setDescription('Faire parler le bot')
    .addStringOption(o => o.setName('message').setDescription('Message').setRequired(true))
    .addChannelOption(o => o.setName('salon').setDescription('Salon cible').setRequired(false)),
  async execute(interaction) {
    const text = interaction.options.getString('message');
    const channel = interaction.options.getChannel('salon') || interaction.channel;
    await channel.send(text);
    await interaction.reply({ content: 'Message envoyé.', ephemeral: true });
  },
};
