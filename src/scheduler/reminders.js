const cron = require('node-cron');
const { all, run } = require('../database/db');

function start(client) {
  cron.schedule('* * * * *', async () => {
    const now = Math.floor(Date.now() / 1000);
    const reminders = all('SELECT * FROM reminders WHERE remind_at <= ?', [now]);
    for (const r of reminders) {
      const channel = await client.channels.fetch(r.channel_id).catch(() => null);
      if (channel) await channel.send(`⏰ <@${r.user_id}>, rappel : ${r.message}`).catch(() => {});
      run('DELETE FROM reminders WHERE id = ?', [r.id]);
    }
  });
}

module.exports = { start };
