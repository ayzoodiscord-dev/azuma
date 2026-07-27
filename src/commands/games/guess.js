const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('guess').setDescription('Deviner un nombre entre 1 et 100')
    .addIntegerOption(o => o.setName('max').setDescription('Maximum').setRequired(false).setMinValue(10).setMaxValue(1000)),
  async execute(interaction) {
    const max = interaction.options.getInteger('max') || 100;
    const target = Math.floor(Math.random() * max) + 1;
    let attempts = 0;

    const embed = createEmbed({ title: 'Devine le nombre', description: `J'ai choisi un nombre entre 1 et ${max}.\nRéponds avec un nombre dans le chat.` });
    const msg = await interaction.reply({ embeds: [embed], fetchReply: true });

    const filter = m => m.author.id === interaction.user.id && !isNaN(parseInt(m.content));
    const collector = interaction.channel.createMessageCollector({ filter, time: 120000 });

    collector.on('collect', async m => {
      const n = parseInt(m.content, 10);
      if (n < 1 || n > max) return;
      attempts++;
      await m.delete().catch(() => {});
      if (n === target) {
        collector.stop();
        await interaction.editReply({ embeds: [createEmbed({ title: 'Devine le nombre', description: `🎉 Bravo ! Le nombre était **${target}**.\nTrouvé en **${attempts}** essais.`, color: 0x57F287 })] });
      } else if (n < target) {
        await interaction.editReply({ embeds: [createEmbed({ title: 'Devine le nombre', description: `**${n}** est trop petit. Essais : ${attempts}` })] });
      } else {
        await interaction.editReply({ embeds: [createEmbed({ title: 'Devine le nombre', description: `**${n}** est trop grand. Essais : ${attempts}` })] });
      }
    });
  },
};
