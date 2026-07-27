const { SlashCommandBuilder, AttachmentBuilder } = require('discord.js');
const { users } = require('../../database/queries');
const { createRankCard } = require('../../utils/canvas');
const { errorEmbed } = require('../../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('rank').setDescription('Voir sa carte de niveau')
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(false)),
  async execute(interaction) {
    const target = interaction.options.getMember('membre') || interaction.member;
    const all = users.top(interaction.guild.id, 1000);
    const rank = all.findIndex(u => u.id === target.id) + 1;
    const user = users.getOrCreate(target.id, interaction.guild.id);
    const buffer = await createRankCard({
      username: target.user.username,
      avatarURL: target.user.displayAvatarURL({ extension: 'png', size: 256 }),
      level: user.level,
      xp: user.xp,
      rank: rank || all.length + 1,
    });
    await interaction.reply({ files: [new AttachmentBuilder(buffer, { name: 'rank.png' })] });
  },
};
