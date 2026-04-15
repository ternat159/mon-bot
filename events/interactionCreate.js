const config = require('../config');

module.exports = (client) => {
  client.on('interactionCreate', async interaction => {
    if (!interaction.isButton()) return;

    if (interaction.customId === 'accept_rules') {
      const member = interaction.member;

      await member.roles.remove(config.roles.unverified);
      await member.roles.add(config.roles.verified);
      await member.roles.add(config.roles.laroom);

      await interaction.reply({
        content: "🔥 Bienvenue dans le serveur",
        ephemeral: true
      });
    }
  });
};