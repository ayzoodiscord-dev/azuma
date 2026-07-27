const { SlashCommandBuilder } = require('discord.js');
const { createEmbed, errorEmbed } = require('../../utils/helpers');

const words = ['DISCORD', 'BANANE', 'ORDINATEUR', 'RAILWAY', 'JAVASCRIPT', 'PROGRAMMATION', 'BOT', 'MODERATION', 'NIVEAU', 'ECONOMIE'];

module.exports = {
  data: new SlashCommandBuilder().setName('hangman').setDescription('Jeu du pendu'),
  async execute(interaction) {
    const word = words[Math.floor(Math.random() * words.length)];
    const found = new Array(word.length).fill(false);
    const tried = [];
    let attempts = 6;

    const render = () => {
      let display = '';
      for (let i = 0; i < word.length; i++) display += found[i] ? word[i] : '_';
      return display.split('').join(' ');
    };

    const embed = createEmbed({ title: 'Jeu du pendu', description: `${render()}\n\nEssais restants : ${attempts}\nLettres essayées : ${tried.join(', ') || 'aucune'}` });
    const msg = await interaction.reply({ embeds: [embed], fetchReply: true });

    const filter = m => m.author.id === interaction.user.id && m.content.length === 1 && /^[a-zA-Z]$/.test(m.content);
    const collector = interaction.channel.createMessageCollector({ filter, time: 120000 });

    collector.on('collect', async m => {
      const letter = m.content.toUpperCase();
      if (tried.includes(letter)) return;
      tried.push(letter);
      let ok = false;
      for (let i = 0; i < word.length; i++) {
        if (word[i] === letter) { found[i] = true; ok = true; }
      }
      if (!ok) attempts--;
      await m.delete().catch(() => {});

      if (found.every(Boolean)) {
        collector.stop();
        await interaction.editReply({ embeds: [createEmbed({ title: 'Jeu du pendu', description: `🎉 Gagné ! Le mot était **${word}**.`, color: 0x57F287 })] });
        return;
      }
      if (attempts <= 0) {
        collector.stop();
        await interaction.editReply({ embeds: [createEmbed({ title: 'Jeu du pendu', description: `💀 Perdu ! Le mot était **${word}**.`, color: 0xED4245 })] });
        return;
      }
      await interaction.editReply({ embeds: [createEmbed({ title: 'Jeu du pendu', description: `${render()}\n\nEssais restants : ${attempts}\nLettres essayées : ${tried.join(', ')}` })] });
    });
  },
};
