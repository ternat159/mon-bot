const config = require('../config');

function isAdmin(member) {
  return member.roles.cache.has(config.roles.admin) ||
         member.roles.cache.has(config.roles.adminPlus);
}

function isMod(member) {
  return member.roles.cache.has(config.roles.mod);
}

module.exports = { isAdmin, isMod };