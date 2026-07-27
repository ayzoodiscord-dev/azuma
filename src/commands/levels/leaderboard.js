const { SlashCommandBuilder, AttachmentBuilder } = require('discord.js');
const { users } = require('../../database/queries');
const { createLeaderboard } = require('../../utils/canvas');
const { errorEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder().setName('leaderboard').setDescription('Classement des niveaux'),
  async execute(interaction) {
    const top = users.top(interaction.guild.id, 10);
    if (!top.length) return interaction.reply({ embeds: [errorEmbed('Aucun membre classé.')], ephemeral: true });
    const usersData = await Promise.all(top.map(async (u, i) => {
      const member = await interaction.guild.members.fetch(u.id).catch(() => null);
      return { username: member?.user?.username || 'Inconnu', level: u.level, xp: u.xp };
    }));
    const buffer = await createLeaderboard({ guildName: interaction.guild.name, users: usersData });
    await interaction.reply({ files: [new AttachmentBuilder(buffer, { name: 'leaderboard.png' })] });
  },
};
