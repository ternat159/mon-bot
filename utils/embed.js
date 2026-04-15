const { EmbedBuilder } = require('discord.js');
const config = require('../config');

function baseEmbed() {
  return new EmbedBuilder()
    .setColor(0xff0000)
    .setThumbnail(config.logoUrl)
    .setFooter({ text: "LRM Server" });
}

module.exports = { baseEmbed };