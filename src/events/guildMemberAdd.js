const { AttachmentBuilder } = require('discord.js');
const { guilds, logs } = require('../database/queries');
const { createWelcomeCard } = require('../utils/canvas');
const { sendLog } = require('../utils/logSender');

module.exports = {
  name: 'guildMemberAdd',
  async execute(member, client) {
    const config = guilds.getOrCreate(member.guild.id);

    if (config.autorole) {
      const role = member.guild.roles.cache.get(config.autorole);
      if (role && role.editable) {
        await member.roles.add(role).catch(() => {});
      }
    }

    if (config.welcome_enabled && config.welcome_channel) {
      const channel = member.guild.channels.cache.get(config.welcome_channel);
      if (channel && channel.isTextBased()) {
        const message = (config.welcome_message || 'Bienvenue {user} sur {server} !')
          .replace('{user}', `<@${member.id}>`)
          .replace('{server}', member.guild.name)
          .replace('{membercount}', member.guild.memberCount);

        try {
          const buffer = await createWelcomeCard({
            username: member.user.username,
            avatarURL: member.user.displayAvatarURL({ extension: 'png', size: 256 }),
            guildName: member.guild.name,
            memberCount: member.guild.memberCount,
          });
          const attachment = new AttachmentBuilder(buffer, { name: 'welcome.png' });
          await channel.send({ content: message, files: [attachment] });
        } catch {
          await channel.send(message);
        }
      }
    }

    logs.add(member.guild.id, 'MEMBER_JOIN', member.id, null, null, `Membre #${member.guild.memberCount}`);
    await sendLog(member.guild, 'MEMBER_JOIN', `**${member.user.tag}** a rejoint le serveur. Membre #${member.guild.memberCount}.`);
  },
};
