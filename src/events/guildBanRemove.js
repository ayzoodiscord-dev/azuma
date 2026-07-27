const { logs } = require('../database/queries');

module.exports = {
  name: 'guildBanRemove',
  async execute(ban, client) {
    logs.add(ban.guild.id, 'BAN_REMOVE', null, ban.user.id, null, null);
  },
};
