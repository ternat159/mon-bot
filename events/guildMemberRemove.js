const config = require('../config');

module.exports = (client) => {
  client.on('guildMemberRemove', member => {
    const channel = member.guild.channels.cache.get(config.channels.departs);
    if (channel) channel.send(`👋 ${member.user.tag} a quitté le serveur`);
  });
};