const { SlashCommandBuilder } = require('discord.js');
const { errorEmbed, createEmbed } = require('../../utils/helpers');
const { weather } = require('../../utils/api');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('weather').setDescription('Météo d\'une ville')
    .addStringOption(o => o.setName('ville').setDescription('Ville').setRequired(true)),
  async execute(interaction) {
    await interaction.deferReply();
    const city = interaction.options.getString('ville');
    const data = await weather(city);
    if (!data) return interaction.editReply({ embeds: [errorEmbed('Ville introuvable ou service indisponible.')] });
    await interaction.editReply({ embeds: [createEmbed({ title: `Météo à ${city}`, description: `Condition : ${data.condition}\nTempérature : ${data.temp}\nVent : ${data.wind}\nHumidité : ${data.humidity}` })] });
  },
};
