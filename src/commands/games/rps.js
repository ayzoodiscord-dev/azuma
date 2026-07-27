const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ComponentType } = require('discord.js');
const { createEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('rps').setDescription('Pierre, feuille, ciseaux')
    .addUserOption(o => o.setName('adversaire').setDescription('Joueur à défier').setRequired(false)),
  async execute(interaction) {
    const choices = ['Pierre', 'Feuille', 'Ciseaux'];
    const emojis = { Pierre: '✊', Feuille: '✋', Ciseaux: '✌️' };
    const opponent = interaction.options.getUser('adversaire') || interaction.client.user;
    const isBot = opponent.id === interaction.client.user.id;

    const row = new ActionRowBuilder().addComponents(
      choices.map(c => new ButtonBuilder().setCustomId(`rps_${c}`).setLabel(c).setStyle(ButtonStyle.Primary))
    );

    const content = isBot ? `${interaction.user.toString()} joue contre le bot !` : `${opponent.toString()}, tu as été défié(e) par ${interaction.user.toString()} !`;
    await interaction.reply({ content, components: [row] });

    const filter = i => i.customId.startsWith('rps_') && (i.user.id === interaction.user.id || (!isBot && i.user.id === opponent.id));
    const collector = interaction.channel.createMessageComponentCollector({ componentType: ComponentType.Button, filter, time: 30000 });

    const plays = {};
    collector.on('collect', async i => {
      const choice = i.customId.split('_')[1];
      plays[i.user.id] = choice;
      await i.reply({ content: `Tu as choisi ${emojis[choice]} ${choice}.`, ephemeral: true });
      if (isBot && plays[interaction.user.id]) {
        plays[opponent.id] = choices[Math.floor(Math.random() * 3)];
        collector.stop();
      }
      if (Object.keys(plays).length >= 2) collector.stop();
    });

    collector.on('end', async () => {
      const p1 = plays[interaction.user.id];
      const p2 = plays[opponent.id] || choices[Math.floor(Math.random() * 3)];
      if (!p1) {
        await interaction.editReply({ content: 'Temps écoulé.', components: [] });
        return;
      }
      let result = 'Égalité !';
      if ((p1 === 'Pierre' && p2 === 'Ciseaux') || (p1 === 'Feuille' && p2 === 'Pierre') || (p1 === 'Ciseaux' && p2 === 'Feuille')) result = `${interaction.user.username} gagne !`;
      else if (p1 !== p2) result = `${opponent.username} gagne !`;
      await interaction.editReply({ content: `Résultat : ${emojis[p1]} ${interaction.user.username} vs ${emojis[p2]} ${opponent.username}\n**${result}**`, components: [] });
    });
  },
};
