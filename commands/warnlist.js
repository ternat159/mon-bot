const fs = require('fs');

const path = './data/warns.json';

module.exports = {
  data: { name: "warnlist" },

  async execute(interaction) {

    const user = interaction.options.getUser('user');

    const data = fs.existsSync(path) ? JSON.parse(fs.readFileSync(path)) : {};

    const warns = data[user.id];

    if (!warns) return interaction.reply("Aucun warn");

    const list = warns.map(w => `#${w.id} ${w.raison}`).join("\n");

    interaction.reply(`📋\n${list}`);
  }
};