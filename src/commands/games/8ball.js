const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');

const responses = ['C\'est certain.', 'Sans aucun doute.', 'Très probablement.', 'Oui.', 'Les signes pointent vers oui.', 'Réponse floue, réessayez.', 'Demandez plus tard.', 'Mieux vaut ne pas vous le dire maintenant.', 'Impossible de prédire.', 'Ne comptez pas dessus.', 'Ma réponse est non.', 'Très douteux.', 'Mes sources disent non.'];

module.exports = {
  data: new SlashCommandBuilder()
    .setName('8ball').setDescription('Pose une question à la boule magique')
    .addStringOption(o => o.setName('question').setDescription('Ta question').setRequired(true)),
  async execute(interaction) {
    const question = interaction.options.getString('question');
    const answer = responses[Math.floor(Math.random() * responses.length)];
    await interaction.reply({ embeds: [createEmbed({ title: '🎱 Boule magique', fields: [{ name: 'Question', value: question }, { name: 'Réponse', value: answer }] })] });
  },
};
