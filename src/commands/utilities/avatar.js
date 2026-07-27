const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('avatar').setDescription('Afficher l\'avatar d\'un membre')
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(false)),
  async execute(interaction) {
    const user = interaction.options.getUser('membre') || interaction.user;
    const embed = new EmbedBuilder()
      .setColor(config.colors.primary)
      .setTitle(`Avatar de ${user.username}`)
      .setImage(user.displayAvatarURL({ size: 4096, extension: 'png' }));
    await interaction.reply({ embeds: [embed] });
  },
};
