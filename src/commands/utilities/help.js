const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');

const labels = {
  configuration: 'Server Config',
  moderation: 'Moderation',
  utilities: 'Utilities',
  games: 'Games',
  fun: 'Fun',
  levels: 'Levels',
  economy: 'Economy',
};

function usage(command) {
  const options = command.data.toJSON().options || [];
  return `Usage: /${command.data.name}${options.map(o => ` ${o.required ? `<${o.name}>` : `[${o.name}]`}`).join('')}`;
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help').setDescription('Liste des commandes')
    .addStringOption(o => o.setName('commande').setDescription('Nom d\'une commande').setRequired(false)),
  async execute(interaction, client) {
    const target = interaction.options.getString('commande');
    if (target) {
      const cmd = client.commands.get(target.toLowerCase());
      if (!cmd) return interaction.reply({ content: 'Commande introuvable.', ephemeral: true });
      return interaction.reply({
        embeds: [new EmbedBuilder().setColor(config.colors.embed).setTitle(`/${cmd.data.name}`).setDescription(`${cmd.data.description}\n\n${usage(cmd)}`)],
      });
    }

    const grouped = new Map();
    for (const command of client.commands.values()) {
      const category = command.category || 'utilities';
      if (!grouped.has(category)) grouped.set(category, []);
      grouped.get(category).push(command);
    }
    const embed = new EmbedBuilder()
      .setColor(config.colors.embed)
      .setTitle('Server Config')
      .setDescription('Les paramètres entre `< >` sont obligatoires, ceux entre `[ ]` sont facultatifs.\n\nVoici toutes les commandes disponibles :');
    for (const [category, commands] of grouped) {
      const lines = commands
        .sort((a, b) => a.data.name.localeCompare(b.data.name))
        .map(command => `**+${command.data.name}** — ${command.data.description}\n\`${usage(command)}\``)
        .join('\n\n');
      embed.addFields({ name: labels[category] || category, value: lines.substring(0, 1024) || 'Aucune' });
    }
    embed.setFooter({ text: `${client.commands.size} commandes • Utilise /help [commande] pour le détail` });
    await interaction.reply({ embeds: [embed] });
  },
};
