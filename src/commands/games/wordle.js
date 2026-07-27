const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');

const words = ['AMOUR', 'CHIEN', 'FLEUR', 'LIVRE', 'NUAGE', 'PLAGE', 'TABLE', 'VILLE', 'RAIDE', 'SOEUR', 'BOIRE', 'DANSE', 'FRUIT', 'GLACE', 'JAMBE', 'MAMAN', 'PAPIER', 'SALON', 'TEXTE', 'VOILE'];

module.exports = {
  data: new SlashCommandBuilder().setName('wordle').setDescription('Devine le mot de 5 lettres'),
  async execute(interaction) {
    const word = words[Math.floor(Math.random() * words.length)];
    let attempts = 0;

    const embed = createEmbed({ title: 'Wordle', description: 'Devine le mot de 5 lettres.\n🟩 = bonne place, 🟨 = lettre présente, ⬛ = absent' });
    const msg = await interaction.reply({ embeds: [embed], fetchReply: true });

    const filter = m => m.author.id === interaction.user.id && m.content.length === 5 && /^[a-zA-Z]+$/.test(m.content);
    const collector = interaction.channel.createMessageCollector({ filter, time: 120000, max: 6 });

    let history = '';
    collector.on('collect', async m => {
      const guess = m.content.toUpperCase();
      attempts++;
      await m.delete().catch(() => {});
      let feedback = '';
      for (let i = 0; i < 5; i++) {
        if (guess[i] === word[i]) feedback += '🟩';
        else if (word.includes(guess[i])) feedback += '🟨';
        else feedback += '⬛';
      }
      history += `${feedback} ${guess}\n`;
      if (guess === word) {
        collector.stop();
        await interaction.editReply({ embeds: [createEmbed({ title: 'Wordle', description: `${history}\n🎉 Gagné en ${attempts} essais !`, color: 0x57F287 })] });
        return;
      }
      await interaction.editReply({ embeds: [createEmbed({ title: 'Wordle', description: `${history}\nEssai ${attempts}/6` })] });
    });

    collector.on('end', async () => {
      if (attempts < 6 && word) await interaction.editReply({ embeds: [createEmbed({ title: 'Wordle', description: `${history}\n💀 Le mot était **${word}**.`, color: 0xED4245 })] });
    });
  },
};
