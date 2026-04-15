const { SlashCommandBuilder } = require('discord.js');
const config = require('../config');
const { isAdmin, isMod } = require('../utils/permission');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Kick user')
    .addUserOption(o => o.setName('user').setRequired(true))
    .addStringOption(o => o.setName('raison').setRequired(true)),

  async execute(interaction) {

    if (!isAdmin(interaction.member) && !isMod(interaction.member))
      return interaction.reply({ content: "❌", ephemeral: true });

    const user = interaction.options.getUser('user');
    const raison = interaction.options.getString('raison');

    const member = interaction.guild.members.cache.get(user.id);

    try {
      await user.send(`👢 Kick: ${raison}`);
    } catch {}

    await member.kick(raison);

    interaction.reply(`✅ Kick`);

    const log = interaction.guild.channels.cache.get(config.channels.logs.kick);
    log.send(`👢 ${user.tag} kick par ${interaction.user.tag}`);
  }
};