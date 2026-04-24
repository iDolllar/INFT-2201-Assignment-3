const isAdmin = require("./isAdmin");
const ownsResource = require("./ownsResource");

function canViewMail(user, mail) {
  return isAdmin(user) || ownsResource(user, mail);
}

module.exports = canViewMail;