const { SlashCommandBuilder } = require('discord.js');
const config = require('../config');
const { isAdmin, isMod } = require('../utils/permission');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Ban user')
    .addUserOption(o => o.setName('user').setRequired(true))
    .addIntegerOption(o => o.setName('temps').setRequired(true))
    .addStringOption(o => o.setName('raison').setRequired(true)),

  async execute(interaction) {

    if (!isAdmin(interaction.member) && !isMod(interaction.member))
      return interaction.reply({ content: "❌", ephemeral: true });

    const user = interaction.options.getUser('user');
    const temps = interaction.options.getInteger('temps');
    const raison = interaction.options.getString('raison');

    const member = interaction.guild.members.cache.get(user.id);

    try {
      await user.send(`🚫 Ban: ${raison}`);
    } catch {}

    await member.ban({ reason: raison });

    interaction.reply(`✅ Banni`);

    const log = interaction.guild.channels.cache.get(config.channels.logs.ban);
    log.send(`🔨 ${user.tag} ban par ${interaction.user.tag}`);

    if (temps > 0) {
      setTimeout(() => {
        interaction.guild.members.unban(user.id);
      }, temps * 3600000);
    }
  }
};