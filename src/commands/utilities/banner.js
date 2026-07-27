const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('banner').setDescription('Afficher la bannière d\'un membre')
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(false)),
  async execute(interaction) {
    const user = interaction.options.getUser('membre') || interaction.user;
    const fetched = await user.fetch();
    const banner = fetched.bannerURL({ size: 4096, extension: 'png' });
    if (!banner) return interaction.reply({ content: 'Cet utilisateur n\'a pas de bannière.', ephemeral: true });
    const embed = new EmbedBuilder().setColor(config.colors.primary).setTitle(`Bannière de ${user.username}`).setImage(banner);
    await interaction.reply({ embeds: [embed] });
  },
};
