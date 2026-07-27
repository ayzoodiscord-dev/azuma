const { logs } = require('../database/queries');
const { sendLog } = require('../utils/logSender');

module.exports = {
  name: 'messageDelete',
  async execute(message, client) {
    if (!message.guild || message.author?.bot) return;
    const { guilds } = require('../database/queries');
    const config = guilds.getOrCreate(message.guild.id);
    if (!config.log_enabled || !config.log_channel) return;
    logs.add(message.guild.id, 'MESSAGE_DELETE', message.author?.id, null, null, message.content?.substring(0, 500) || '[contenu inaccessible]');
    await sendLog(message.guild, 'MESSAGE_DELETE', `Message supprimé par <@${message.author.id}> dans <#${message.channel.id}> : ${message.content?.substring(0, 500) || '[contenu inaccessible]'}`);
  },
};
