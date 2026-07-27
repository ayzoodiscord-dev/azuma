const { logs } = require('../database/queries');

module.exports = {
  name: 'guildBanAdd',
  async execute(ban, client) {
    logs.add(ban.guild.id, 'BAN_ADD', null, ban.user.id, null, null);
  },
};
