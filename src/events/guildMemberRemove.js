const { guilds, logs } = require('../database/queries');
const { sendLog } = require('../utils/logSender');

module.exports = {
  name: 'guildMemberRemove',
  async execute(member, client) {
    const config = guilds.getOrCreate(member.guild.id);

    if (config.leave_enabled && config.leave_channel) {
      const channel = member.guild.channels.cache.get(config.leave_channel);
      if (channel && channel.isTextBased()) {
        const message = (config.leave_message || '{user} a quitté {server}.')
          .replace('{user}', `${member.user.username}`)
          .replace('{server}', member.guild.name)
          .replace('{membercount}', member.guild.memberCount);
        await channel.send(message).catch(() => {});
      }
    }

    logs.add(member.guild.id, 'MEMBER_LEAVE', member.id, null, null, null);
    await sendLog(member.guild, 'MEMBER_LEAVE', `**${member.user.tag}** a quitté le serveur.`);
  },
};
