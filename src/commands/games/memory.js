const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder().setName('memory').setDescription('Jeu de mémoire simple'),
  async execute(interaction) {
    const emojis = ['🍎', '🍌', '🍇', '🍓', '🍒', '🍍', '🥝', '🍉'];
    const cards = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
    const hidden = cards.map(() => '❓');
    let first = null;

    const render = () => `\`\`\`${hidden.map((c, i) => `${i + 1}:${c}`).join('  ')}\`\`\``;
    const msg = await interaction.reply({ embeds: [createEmbed({ title: 'Memory', description: `Trouve les paires !\n${render()}\nRéponds avec deux numéros (ex: 1 5).` })], fetchReply: true });

    const filter = m => m.author.id === interaction.user.id && /^\d+ \d+$/.test(m.content);
    const collector = interaction.channel.createMessageCollector({ filter, time: 180000 });

    collector.on('collect', async m => {
      const [a, b] = m.content.split(' ').map(n => parseInt(n, 10) - 1);
      await m.delete().catch(() => {});
      if (a < 0 || b < 0 || a >= cards.length || b >= cards.length || a === b || hidden[a] !== '❓' || hidden[b] !== '❓') return;
      hidden[a] = cards[a];
      hidden[b] = cards[b];
      let desc = `${render()}\n`;
      if (cards[a] === cards[b]) desc += '🎉 Paire trouvée !';
      else {
        desc += '❌ Pas une paire.';
        setTimeout(() => { hidden[a] = '❓'; hidden[b] = '❓'; }, 1500);
      }
      await interaction.editReply({ embeds: [createEmbed({ title: 'Memory', description: desc })] });
      if (hidden.every(c => c !== '❓')) {
        collector.stop();
        await interaction.editReply({ embeds: [createEmbed({ title: 'Memory', description: '🎉 Tu as trouvé toutes les paires !', color: 0x57F287 })] });
      }
    });
  },
};
