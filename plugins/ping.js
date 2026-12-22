module.exports = {
  commands: ["ping"],
  description: "Check response speed",
  async run({ sock, from, msg }) {
    const start = Date.now();
    await sock.sendMessage(from, { text: "Checking..." }, { quoted: msg });
    const ms = Date.now() - start;
    await sock.sendMessage(from, { text: `Pong! ${ms}ms` }, { quoted: msg });
  }
};
