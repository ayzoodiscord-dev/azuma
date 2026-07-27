const { Client, GatewayIntentBits, Partials, ActivityType } = require('discord.js');
const config = require('./config');
const { initDb } = require('./database/db');
const initDbSchema = require('./database/init');
const { loadCommands } = require('./handlers/commandHandler');
const { loadEvents } = require('./handlers/eventHandler');

if (!config.token) {
  console.error('DISCORD_TOKEN manquant dans le fichier .env');
  process.exit(1);
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildModeration,
  ],
  partials: [Partials.Channel, Partials.Message, Partials.GuildMember],
});

client.config = config;

(async () => {
  await initDb();
  await initDbSchema();
  loadCommands(client);
  loadEvents(client);
  await client.login(config.token);
})();

client.on('error', console.error);
process.on('unhandledRejection', console.error);
