const config = require("../config");

module.exports = {
  commands: ["alive"],
  description: "Check if bot is online",
  async run({ sock, from, msg }) {
    await sock.sendMessage(
      from,
      { text: `${config.botName} is active in the cloud.` },
      { quoted: msg }
    );
  }
};
