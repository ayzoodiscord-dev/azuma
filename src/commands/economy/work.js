const { SlashCommandBuilder } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/helpers');
const { users } = require('../../database/queries');

const COOLDOWN = 60 * 60;
const jobs = ['Développeur', 'Livreur', 'Pâtissier', 'Streamers', 'Designer', 'Agriculteur'];

module.exports = {
  data: new SlashCommandBuilder().setName('work').setDescription('Travailler pour gagner de l\'argent'),
  async execute(interaction) {
    const u = users.getOrCreate(interaction.user.id, interaction.guild.id);
    const now = Math.floor(Date.now() / 1000);
    if (now - u.work_last < COOLDOWN) {
      const remaining = COOLDOWN - (now - u.work_last);
      return interaction.reply({ embeds: [errorEmbed(`Réessaie dans <t:${now + remaining}:R>.`)], ephemeral: true });
    }
    const amount = Math.floor(Math.random() * 150) + 50;
    const job = jobs[Math.floor(Math.random() * jobs.length)];
    users.setBalance(interaction.user.id, interaction.guild.id, u.balance + amount);
    users.setCooldown(interaction.user.id, interaction.guild.id, 'work', now);
    await interaction.reply({ embeds: [successEmbed(`Tu as travaillé comme **${job}** et gagné **${amount}€**.`)] });
  },
};
