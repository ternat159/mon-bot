const fs = require('fs');
const config = require('../config');
const { isAdmin, isMod } = require('../utils/permission');

const path = './data/warns.json';

module.exports = {
  data: { name: "unwarn" },

  async execute(interaction) {

    if (!isAdmin(interaction.member) && !isMod(interaction.member))
      return interaction.reply({ content: "❌", ephemeral: true });

    const user = interaction.options.getUser('user');
    const num = interaction.options.getInteger('numero');

    let data = JSON.parse(fs.readFileSync(path));

    const warns = data[user.id];

    warns.splice(num - 1, 1);
    warns.forEach((w, i) => w.id = i + 1);

    data[user.id] = warns;

    fs.writeFileSync(path, JSON.stringify(data, null, 2));

    const log = interaction.guild.channels.cache.get(config.channels.logs.unwarn);
    log.send(`❌ unwarn ${user.tag}`);

    interaction.reply("✅ supprimé");
  }
};