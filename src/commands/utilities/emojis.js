const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder().setName('emojis').setDescription('Afficher les emojis du serveur'),
  async execute(interaction) {
    const emojis = interaction.guild.emojis.cache.map(emoji => `${emoji} \`:${emoji.name}:\``).join(' ');
    const embed = new EmbedBuilder()
      .setColor(config.colors.embed)
      .setTitle(`Emojis de ${interaction.guild.name}`)
      .setDescription(emojis.substring(0, 4000) || 'Aucun emoji personnalisé.')
      .setFooter({ text: `${interaction.guild.emojis.cache.size} emojis` });
    await interaction.reply({ embeds: [embed] });
  },
};