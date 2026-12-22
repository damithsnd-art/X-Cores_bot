const config = require("../config");

module.exports = {
  commands: ["menu", "help"],
  description: "Show command list",
  async run({ sock, from, msg, commands }) {
    const uniqueCmds = [...new Set([...commands.keys()])].map((c) => `${config.prefix}${c}`);
    const text = [
      `*${config.botName} MENU*`,
      `Prefix: ${config.prefix}`,
      "",
      ...uniqueCmds.map((c) => `- ${c}`)
    ].join("\n");
    await sock.sendMessage(from, { text }, { quoted: msg });
  }
};
