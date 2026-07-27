const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ComponentType } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('connect4').setDescription('Puissance 4')
    .addUserOption(o => o.setName('adversaire').setDescription('Adversaire').setRequired(true)),
  async execute(interaction) {
    const p1 = interaction.user;
    const p2 = interaction.options.getUser('adversaire');
    if (p1.id === p2.id) return interaction.reply({ content: 'Choisis un autre joueur.', ephemeral: true });
    const board = Array(6).fill(null).map(() => Array(7).fill(null));
    const players = { [p1.id]: '🔴', [p2.id]: '🟡' };
    let current = p1.id;

    const render = () => {
      const rows = [];
      for (let r = 0; r < 6; r++) rows.push(board[r].map(c => c || '⚪').join(''));
      return rows.reverse().join('\n');
    };

    const drop = col => {
      for (let r = 0; r < 6; r++) if (!board[r][col]) { board[r][col] = players[current]; return true; }
      return false;
    };

    const checkWin = () => {
      const p = players[current];
      for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) if (board[r][c] === p) {
        if (c + 3 < 7 && board[r][c+1] === p && board[r][c+2] === p && board[r][c+3] === p) return true;
        if (r + 3 < 6 && board[r+1][c] === p && board[r+2][c] === p && board[r+3][c] === p) return true;
        if (r + 3 < 6 && c + 3 < 7 && board[r+1][c+1] === p && board[r+2][c+2] === p && board[r+3][c+3] === p) return true;
        if (r + 3 < 6 && c - 3 >= 0 && board[r+1][c-1] === p && board[r+2][c-2] === p && board[r+3][c-3] === p) return true;
      }
      return false;
    };

    const row = new ActionRowBuilder();
    for (let c = 0; c < 7; c++) row.addComponents(new ButtonBuilder().setCustomId(`c4_${c}`).setLabel(`${c + 1}`).setStyle(ButtonStyle.Primary));

    const msg = await interaction.reply({ content: `C'est au tour de <@${current}>`, components: [row], fetchReply: true });
    const filter = i => i.customId.startsWith('c4_') && (i.user.id === p1.id || i.user.id === p2.id);
    const collector = msg.createMessageComponentCollector({ componentType: ComponentType.Button, filter, time: 180000 });

    collector.on('collect', async i => {
      if (i.user.id !== current) return i.reply({ content: 'Ce n\'est pas ton tour.', ephemeral: true });
      const col = parseInt(i.customId.split('_')[1], 10);
      if (!drop(col)) return i.reply({ content: 'Colonne pleine.', ephemeral: true });
      if (checkWin()) {
        collector.stop();
        await i.update({ content: `🎉 <@${current}> a gagné !\n\n${render()}`, components: [] });
        return;
      }
      if (board.every(row => row.every(Boolean))) {
        collector.stop();
        await i.update({ content: `Match nul !\n\n${render()}`, components: [] });
        return;
      }
      current = current === p1.id ? p2.id : p1.id;
      await i.update({ content: `C'est au tour de <@${current}>\n\n${render()}`, components: [row] });
    });
  },
};
