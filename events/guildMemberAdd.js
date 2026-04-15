const config = require('../config');

module.exports = (client) => {
  client.on('guildMemberAdd', async member => {

    await member.roles.add(config.roles.unverified);

    const channel = member.guild.channels.cache.get(config.channels.arrivees);
    if (channel) channel.send(`👋 Bienvenue ${member.user.tag}`);
  });
};