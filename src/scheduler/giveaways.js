const cron = require('node-cron');
const { giveaways } = require('../database/queries');
const { EmbedBuilder } = require('discord.js');
const config = require('../config');

function start(client) {
  cron.schedule('* * * * *', async () => {
    const now = Math.floor(Date.now() / 1000);
    const active = giveaways.getActive();
    for (const g of active) {
      if (g.ends_at > now) continue;
      const channel = await client.channels.fetch(g.channel_id).catch(() => null);
      if (!channel) continue;
      const msg = await channel.messages.fetch(g.message_id).catch(() => null);
      const entries = giveaways.getEntries(g.id).map(e => e.user_id);
      const winners = [];
      const count = Math.min(g.winners_count, entries.length);
      for (let i = 0; i < count; i++) {
        const idx = Math.floor(Math.random() * entries.length);
        winners.push(entries.splice(idx, 1)[0]);
      }
      giveaways.end(g.id);
      const embed = new EmbedBuilder()
        .setColor(config.colors.success)
        .setTitle('🎉 Giveaway terminé')
        .setDescription(`Prix : **${g.prize}**\nGagnants : ${winners.length ? winners.map(id => `<@${id}>`).join(', ') : 'Aucun participant'}`);
      if (msg) await msg.edit({ embeds: [embed], components: [] }).catch(() => {});
      await channel.send({ content: winners.length ? `Félicitations ${winners.map(id => `<@${id}>`).join(', ')} ! Tu as gagné **${g.prize}** !` : 'Aucun gagnant.' }).catch(() => {});
    }
  });
}

module.exports = { start };
