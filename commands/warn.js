const fs = require('fs');
const config = require('../config');
const { isAdmin, isMod } = require('../utils/permission');

const path = './data/warns.json';

module.exports = {
  data: { name: "warn" },

  async execute(interaction) {

    if (!isAdmin(interaction.member) && !isMod(interaction.member))
      return interaction.reply({ content: "❌", ephemeral: true });

    const user = interaction.options.getUser('user');
    const raison = interaction.options.getString('raison');

    let data = fs.existsSync(path) ? JSON.parse(fs.readFileSync(path)) : {};

    if (!data[user.id]) data[user.id] = [];

    data[user.id].push({
      id: data[user.id].length + 1,
      raison
    });

    fs.writeFileSync(path, JSON.stringify(data, null, 2));

    const log = interaction.guild.channels.cache.get(config.channels.logs.warn);
    log.send(`⚠️ ${user.tag} warn`);

    interaction.reply("✅ warn ajouté");
  }
};