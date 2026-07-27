const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ComponentType } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');

const questions = [
  { q: 'Quelle est la capitale de la France ?', answers: ['Paris', 'Lyon', 'Marseille', 'Toulouse'], correct: 0 },
  { q: 'Combien de planètes dans le système solaire ?', answers: ['7', '8', '9', '10'], correct: 1 },
  { q: 'Quel est le plus grand océan ?', answers: ['Atlantique', 'Indien', 'Pacifique', 'Arctique'], correct: 2 },
  { q: 'Qui a peint la Joconde ?', answers: ['Van Gogh', 'Picasso', 'Léonard de Vinci', 'Monet'], correct: 2 },
];

module.exports = {
  data: new SlashCommandBuilder().setName('quiz').setDescription('Quiz rapide'),
  async execute(interaction) {
    const question = questions[Math.floor(Math.random() * questions.length)];
    const row = new ActionRowBuilder();
    question.answers.forEach((a, i) => row.addComponents(new ButtonBuilder().setCustomId(`quiz_${i}`).setLabel(a).setStyle(ButtonStyle.Primary)));
    const msg = await interaction.reply({ embeds: [createEmbed({ title: 'Quiz', description: question.q })], components: [row], fetchReply: true });

    const filter = i => i.customId.startsWith('quiz_');
    const collector = msg.createMessageComponentCollector({ componentType: ComponentType.Button, filter, time: 30000 });

    collector.on('collect', async i => {
      const answer = parseInt(i.customId.split('_')[1], 10);
      const correct = answer === question.correct;
      await i.update({ embeds: [createEmbed({ title: 'Quiz', description: `${correct ? '✅ Bonne réponse !' : '❌ Mauvaise réponse.'}\nLa bonne réponse était : **${question.answers[question.correct]}**`, color: correct ? 0x57F287 : 0xED4245 })], components: [] });
      collector.stop();
    });
  },
};
