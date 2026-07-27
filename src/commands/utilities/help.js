const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');
const fs = require('fs');
const path = require('path');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help').setDescription('Liste des commandes')
    .addStringOption(o => o.setName('commande').setDescription('Nom d\'une commande').setRequired(false)),
  async execute(interaction, client) {
    const target = interaction.options.getString('commande');
    if (target) {
      const cmd = client.commands.get(target.toLowerCase());
      if (!cmd) return interaction.reply({ content: 'Commande introuvable.', ephemeral: true });
      return interaction.reply({ embeds: [new EmbedBuilder().setColor(config.colors.primary).setTitle(`/${cmd.data.name}`).setDescription(cmd.data.description)] });
    }

    const commandsPath = path.join(__dirname, '../');
    const categories = fs.readdirSync(commandsPath).filter(f => fs.statSync(path.join(commandsPath, f)).isDirectory());
    const embed = new EmbedBuilder().setColor(config.colors.primary).setTitle('Commandes disponibles').setDescription('80 commandes slash réparties en catégories.');
    for (const cat of categories) {
      const files = fs.readdirSync(path.join(commandsPath, cat)).filter(f => f.endsWith('.js'));
      const names = files.map(f => f.replace('.js', '')).sort().join(', ');
      embed.addFields({ name: cat.charAt(0).toUpperCase() + cat.slice(1), value: names || 'Aucune' });
    }
    await interaction.reply({ embeds: [embed] });
  },
};
