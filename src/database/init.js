const { initDb, run } = require('./db');

async function init() {
  await initDb();

  const tables = [
    `CREATE TABLE IF NOT EXISTS guilds (
      id TEXT PRIMARY KEY,
      prefix TEXT DEFAULT '!',
      welcome_channel TEXT,
      welcome_message TEXT DEFAULT 'Bienvenue {user} sur {server} !',
      welcome_enabled INTEGER DEFAULT 0,
      leave_channel TEXT,
      leave_message TEXT DEFAULT '{user} a quitté {server}.',
      leave_enabled INTEGER DEFAULT 0,
      log_channel TEXT,
      log_enabled INTEGER DEFAULT 0,
      modlog_channel TEXT,
      modlog_enabled INTEGER DEFAULT 0,
      level_channel TEXT,
      level_enabled INTEGER DEFAULT 1,
      autorole TEXT,
      muterole TEXT,
      language TEXT DEFAULT 'fr',
      created_at INTEGER DEFAULT (strftime('%s','now'))
    )`,
    `CREATE TABLE IF NOT EXISTS users (
      id TEXT,
      guild_id TEXT,
      xp INTEGER DEFAULT 0,
      level INTEGER DEFAULT 0,
      messages INTEGER DEFAULT 0,
      balance INTEGER DEFAULT 0,
      bank INTEGER DEFAULT 0,
      daily_last INTEGER DEFAULT 0,
      work_last INTEGER DEFAULT 0,
      beg_last INTEGER DEFAULT 0,
      PRIMARY KEY (id, guild_id)
    )`,
    `CREATE TABLE IF NOT EXISTS warnings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      guild_id TEXT,
      user_id TEXT,
      moderator_id TEXT,
      reason TEXT,
      created_at INTEGER DEFAULT (strftime('%s','now'))
    )`,
    `CREATE TABLE IF NOT EXISTS logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      guild_id TEXT,
      type TEXT,
      user_id TEXT,
      target_id TEXT,
      reason TEXT,
      details TEXT,
      created_at INTEGER DEFAULT (strftime('%s','now'))
    )`,
    `CREATE TABLE IF NOT EXISTS reminders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT,
      channel_id TEXT,
      message TEXT,
      remind_at INTEGER
    )`,
    `CREATE TABLE IF NOT EXISTS giveaways (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      guild_id TEXT,
      channel_id TEXT,
      message_id TEXT,
      prize TEXT,
      winners_count INTEGER,
      ends_at INTEGER,
      ended INTEGER DEFAULT 0
    )`,
    `CREATE TABLE IF NOT EXISTS giveaway_entries (
      giveaway_id INTEGER,
      user_id TEXT,
      UNIQUE(giveaway_id, user_id)
    )`,
  ];

  for (const sql of tables) {
    run(sql);
  }

  console.log('Base de données initialisée.');
}

module.exports = init;
if (require.main === module) init();
