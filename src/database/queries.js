const { run, get, all } = require('./db');

const guilds = {
  getOrCreate: (id) => {
    let g = get('SELECT * FROM guilds WHERE id = ?', [id]);
    if (!g) {
      run('INSERT INTO guilds (id) VALUES (?)', [id]);
      g = get('SELECT * FROM guilds WHERE id = ?', [id]);
    }
    return g;
  },
  set: (id, field, value) => run(`UPDATE guilds SET ${field} = ? WHERE id = ?`, [value, id]),
  update: (id, data) => {
    const keys = Object.keys(data);
    if (!keys.length) return;
    const sets = keys.map(k => `${k} = ?`).join(', ');
    run(`UPDATE guilds SET ${sets} WHERE id = ?`, [...keys.map(k => data[k]), id]);
  },
};

const users = {
  getOrCreate: (id, guildId) => {
    let u = get('SELECT * FROM users WHERE id = ? AND guild_id = ?', [id, guildId]);
    if (!u) {
      run('INSERT INTO users (id, guild_id) VALUES (?, ?)', [id, guildId]);
      u = get('SELECT * FROM users WHERE id = ? AND guild_id = ?', [id, guildId]);
    }
    return u;
  },
  addXp: (id, guildId, amount) => run('UPDATE users SET xp = xp + ? WHERE id = ? AND guild_id = ?', [amount, id, guildId]),
  setXp: (id, guildId, xp) => run('UPDATE users SET xp = ? WHERE id = ? AND guild_id = ?', [xp, id, guildId]),
  setLevel: (id, guildId, level) => run('UPDATE users SET level = ? WHERE id = ? AND guild_id = ?', [level, id, guildId]),
  incrementMessages: (id, guildId) => run('UPDATE users SET messages = messages + 1 WHERE id = ? AND guild_id = ?', [id, guildId]),
  top: (guildId, limit = 10) => all('SELECT * FROM users WHERE guild_id = ? ORDER BY xp DESC LIMIT ?', [guildId, limit]),
  resetGuild: (guildId) => run('DELETE FROM users WHERE guild_id = ?', [guildId]),
  resetUser: (id, guildId) => run('UPDATE users SET xp = 0, level = 0, messages = 0 WHERE id = ? AND guild_id = ?', [id, guildId]),
  getEconomy: (id, guildId) => users.getOrCreate(id, guildId),
  setBalance: (id, guildId, balance) => run('UPDATE users SET balance = ? WHERE id = ? AND guild_id = ?', [balance, id, guildId]),
  setBank: (id, guildId, bank) => run('UPDATE users SET bank = ? WHERE id = ? AND guild_id = ?', [bank, id, guildId]),
  setCooldown: (id, guildId, type, time) => run(`UPDATE users SET ${type}_last = ? WHERE id = ? AND guild_id = ?`, [time, id, guildId]),
};

const warnings = {
  add: (guildId, userId, moderatorId, reason) => run('INSERT INTO warnings (guild_id, user_id, moderator_id, reason) VALUES (?, ?, ?, ?)', [guildId, userId, moderatorId, reason]),
  get: (guildId, userId) => all('SELECT * FROM warnings WHERE guild_id = ? AND user_id = ? ORDER BY created_at DESC', [guildId, userId]),
  count: (guildId, userId) => get('SELECT COUNT(*) as c FROM warnings WHERE guild_id = ? AND user_id = ?', [guildId, userId]).c,
  remove: (id) => run('DELETE FROM warnings WHERE id = ?', [id]),
  clear: (guildId, userId) => run('DELETE FROM warnings WHERE guild_id = ? AND user_id = ?', [guildId, userId]),
};

const logs = {
  add: (guildId, type, userId, targetId, reason, details) => run('INSERT INTO logs (guild_id, type, user_id, target_id, reason, details) VALUES (?, ?, ?, ?, ?, ?)', [guildId, type, userId, targetId, reason, details]),
  recent: (guildId, limit = 25) => all('SELECT * FROM logs WHERE guild_id = ? ORDER BY created_at DESC LIMIT ?', [guildId, limit]),
};

const giveaways = {
  create: (guildId, channelId, messageId, prize, winnersCount, endsAt) => run('INSERT INTO giveaways (guild_id, channel_id, message_id, prize, winners_count, ends_at) VALUES (?, ?, ?, ?, ?, ?)', [guildId, channelId, messageId, prize, winnersCount, endsAt]),
  getActive: () => all('SELECT * FROM giveaways WHERE ended = 0 AND ends_at <= strftime(\'%s\',\'now\')'),
  getByMessageId: (messageId) => get('SELECT * FROM giveaways WHERE message_id = ?', [messageId]),
  addEntry: (giveawayId, userId) => run('INSERT OR IGNORE INTO giveaway_entries (giveaway_id, user_id) VALUES (?, ?)', [giveawayId, userId]),
  getEntries: (giveawayId) => all('SELECT user_id FROM giveaway_entries WHERE giveaway_id = ?', [giveawayId]),
  end: (id) => run('UPDATE giveaways SET ended = 1 WHERE id = ?', [id]),
};

module.exports = { guilds, users, warnings, logs, giveaways };
