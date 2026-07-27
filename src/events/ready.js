const { ActivityType } = require('discord.js');
const { initDb } = require('../database/db');
const giveaways = require('../scheduler/giveaways');
const reminders = require('../scheduler/reminders');

module.exports = {
  name: 'ready',
  once: true,
  async execute(client) {
    await initDb();
    giveaways.start(client);
    reminders.start(client);
    console.log(`Connecté en tant que ${client.user.tag} (${client.user.id})`);
    client.user.setActivity('80+ commandes • /help', { type: ActivityType.Watching });
  },
};
