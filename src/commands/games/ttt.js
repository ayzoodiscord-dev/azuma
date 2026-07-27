const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ComponentType } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ttt').setDescription('Morpion')
    .addUserOption(o => o.setName('adversaire').setDescription('Adversaire').setRequired(true)),
  async execute(interaction) {
    const p1 = interaction.user;
    const p2 = interaction.options.getUser('adversaire');
    if (p2.bot) return interaction.reply({ content: 'Ne joue pas contre un bot.', ephemeral: true });
    if (p1.id === p2.id) return interaction.reply({ content: 'Choisis un autre joueur.', ephemeral: true });

    const board = Array(9).fill(null);
    const players = { [p1.id]: 'X', [p2.id]: 'O' };
    let current = p1.id;

    const render = () => {
      const rows = [];
      for (let r = 0; r < 3; r++) {
        const row = new ActionRowBuilder();
        for (let c = 0; c < 3; c++) {
          const idx = r * 3 + c;
          const label = board[idx] || '\u200b';
          const disabled = !!board[idx];
          const style = board[idx] === 'X' ? ButtonStyle.Primary : (board[idx] === 'O' ? ButtonStyle.Danger : ButtonStyle.Secondary);
          row.addComponents(new ButtonBuilder().setCustomId(`ttt_${idx}`).setLabel(label).setStyle(style).setDisabled(disabled));
        }
        rows.push(row);
      }
      return rows;
    };

    const msg = await interaction.reply({ content: `C'est au tour de <@${current}> (X)`, components: render(), fetchReply: true });

    const filter = i => i.customId.startsWith('ttt_') && (i.user.id === p1.id || i.user.id === p2.id);
    const collector = msg.createMessageComponentCollector({ componentType: ComponentType.Button, filter, time: 120000 });

    const winLines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    const checkWin = () => winLines.some(([a,b,c]) => board[a] && board[a] === board[b] && board[a] === board[c]);

    collector.on('collect', async i => {
      if (i.user.id !== current) return i.reply({ content: 'Ce n\'est pas ton tour.', ephemeral: true });
      const idx = parseInt(i.customId.split('_')[1], 10);
      board[idx] = players[current];
      if (checkWin()) {
        collector.stop();
        await i.update({ content: `🎉 <@${current}> a gagné !`, components: render() });
        return;
      }
      if (board.every(Boolean)) {
        collector.stop();
        await i.update({ content: 'Match nul !', components: render() });
        return;
      }
      current = current === p1.id ? p2.id : p1.id;
      await i.update({ content: `C'est au tour de <@${current}> (${players[current]})`, components: render() });
    });

    collector.on('end', async () => {
      if (!board.every(Boolean) && !winLines.some(([a,b,c]) => board[a] && board[a] === board[b] && board[a] === board[c])) {
        await interaction.editReply({ content: 'Partie terminée par inactivité.', components: render().map(r => { r.components.forEach(b => b.setDisabled(true)); return r; }) });
      }
    });
  },
};
