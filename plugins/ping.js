module.exports = {
  commands: ["ping"],
  description: "Check response speed",
  async run({ sock, from, msg }) {
    const start = Date.now();
    const sent = await sock.sendMessage(from, { text: "⚡ _Checking latency..._" }, { quoted: msg });
    const ms = Date.now() - start;

    const pingText = `╭─── [ X-CORES PING ] ───>
│
│ 🏓 PONG!
│ ◈ SPEED: ${ms}ms
│ ◈ STATUS: Stable ⚡
│
╰────────────────────────>`;

    await sock.sendMessage(from, { text: pingText, edit: sent.key }).catch(() =>
      sock.sendMessage(from, { text: pingText }, { quoted: msg })
    );
  }
};
