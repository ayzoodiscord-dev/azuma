const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');

const roasts = [
  'Même le mode économie d’énergie de ton téléphone a plus de présence que toi.',
  'Tu es la preuve qu’un chargement peut durer toute une vie.',
  'Ton historique de recherche a besoin d’un avocat.',
  'Tu as tellement peu de chance que même pile ou face tombe sur la tranche.',
  'Tu es unique… comme une erreur 404.',
];

module.exports = {
  data: new SlashCommandBuilder()
    .setName('roast')
    .setDescription('Envoyer une vanne légère')
    .addUserOption(o => o.setName('membre').setDescription('Membre ciblé').setRequired(false)),
  async execute(interaction) {
    const member = interaction.options.getMember('membre') || interaction.member;
    const roast = roasts[Math.floor(Math.random() * roasts.length)];
    await interaction.reply({ embeds: [createEmbed({ title: 'Roast', description: `**${member.user.username}** : ${roast}` })] });
  },
};