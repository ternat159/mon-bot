const config = require('../config');

module.exports = (client) => {
  client.on('guildMemberUpdate', async (oldMember, newMember) => {

    if (
      !oldMember.roles.cache.has(config.verificationRole) &&
      newMember.roles.cache.has(config.verificationRole)
    ) {

      const rules = newMember.guild.channels.cache.get(config.channels.rules);

      try {
        await newMember.send(`✅ Vérifié ! Lis le règlement : ${rules.url}`);
      } catch {}
    }
  });
};