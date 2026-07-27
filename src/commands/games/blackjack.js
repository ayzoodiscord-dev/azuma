const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');

const deck = () => {
  const suits = ['♠', '♥', '♦', '♣'];
  const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  const cards = [];
  for (const s of suits) for (const v of values) cards.push({ suit: s, value: v });
  return cards.sort(() => Math.random() - 0.5);
};

const score = (cards) => {
  let total = 0, aces = 0;
  for (const c of cards) {
    if (c.value === 'A') { aces++; total += 11; }
    else if (['J', 'Q', 'K'].includes(c.value)) total += 10;
    else total += parseInt(c.value, 10);
  }
  while (total > 21 && aces) { total -= 10; aces--; }
  return total;
};

module.exports = {
  data: new SlashCommandBuilder().setName('blackjack').setDescription('Blackjack 21'),
  async execute(interaction) {
    const cards = deck();
    const player = [cards.pop(), cards.pop()];
    const dealer = [cards.pop(), cards.pop()];
    const playerScore = score(player);
    const dealerScore = score(dealer);
    const render = cs => cs.map(c => `${c.value}${c.suit}`).join(' ');
    let result = '';
    if (playerScore === 21) result = 'Blackjack ! Tu gagnes.';
    else if (dealerScore === 21) result = 'Le croupier a un blackjack. Tu perds.';
    else if (playerScore > 21) result = 'Tu as dépassé 21. Perdu.';
    else if (dealerScore > 21) result = 'Le croupier dépasse 21. Tu gagnes.';
    else if (playerScore > dealerScore) result = 'Tu gagnes !';
    else if (playerScore < dealerScore) result = 'Tu perds.';
    else result = 'Égalité.';

    await interaction.reply({ embeds: [createEmbed({ title: 'Blackjack', description: `**Joueur :** ${render(player)} = ${playerScore}\n**Croupier :** ${render(dealer)} = ${dealerScore}\n\n**${result}**` })] });
  },
};
