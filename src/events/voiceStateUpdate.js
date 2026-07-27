const { logs } = require('../database/queries');

module.exports = {
  name: 'voiceStateUpdate',
  async execute(oldState, newState, client) {
    if (!newState.guild) return;
    const { guilds } = require('../database/queries');
    const config = guilds.getOrCreate(newState.guild.id);
    if (!config.log_enabled || !config.log_channel) return;

    const member = newState.member;
    if (!oldState.channel && newState.channel) {
      logs.add(newState.guild.id, 'VOICE_JOIN', member.id, null, null, `Salon: ${newState.channel.name}`);
    } else if (oldState.channel && !newState.channel) {
      logs.add(newState.guild.id, 'VOICE_LEAVE', member.id, null, null, `Salon: ${oldState.channel.name}`);
    }
  },
};
