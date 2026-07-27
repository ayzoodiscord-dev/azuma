const { logs } = require('../database/queries');
const { sendLog } = require('../utils/logSender');

module.exports = {
  name: 'messageUpdate',
  async execute(oldMessage, newMessage, client) {
    if (!newMessage.guild || newMessage.author?.bot || oldMessage.content === newMessage.content) return;
    const { guilds } = require('../database/queries');
    const config = guilds.getOrCreate(newMessage.guild.id);
    if (!config.log_enabled || !config.log_channel) return;
    logs.add(newMessage.guild.id, 'MESSAGE_UPDATE', newMessage.author.id, null, null, `Avant: ${oldMessage.content?.substring(0, 250)}\nAprès: ${newMessage.content?.substring(0, 250)}`);
    await sendLog(newMessage.guild, 'MESSAGE_UPDATE', `Message modifié par <@${newMessage.author.id}> dans <#${newMessage.channel.id}>\nAvant: ${oldMessage.content?.substring(0, 250)}\nAprès: ${newMessage.content?.substring(0, 250)}`);
  },
};
