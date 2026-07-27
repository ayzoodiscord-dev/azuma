const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { users } = require('../../database/queries');
const { xpForLevel } = require('../../utils/helpers');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('levels').setDescription('Voir le niveau d\'un membre')
    .addUserOption(o => o.setName('membre').setDescription('Membre').setRequired(false)),
  async execute(interaction) {
    const target = interaction.options.getMember('membre') || interaction.member;
    const u = users.getOrCreate(target.id, interaction.guild.id);
    const needed = xpForLevel(u.level + 1);
    const embed = new EmbedBuilder()
      .setColor(config.colors.primary)
      .setTitle(`Niveau de ${target.user.username}`)
      .addFields(
        { name: 'Niveau', value: `${u.level}`, inline: true },
        { name: 'XP', value: `${u.xp} / ${needed}`, inline: true },
        { name: 'Messages', value: `${u.messages}`, inline: true }
      );
    await interaction.reply({ embeds: [embed] });
  },
};
