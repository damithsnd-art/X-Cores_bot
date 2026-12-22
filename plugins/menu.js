const config = require("../config");

module.exports = {
  commands: ["menu", "help"],
  description: "Show command list",
  async run({ sock, from, msg, commands }) {
    const imageUrl = "https://i.ibb.co/C0VfXfM/zanta-banner.jpg";
    const uniqueCmds = [...new Set([...commands.keys()])].map((c) => `  ✦ ${config.prefix}${c}`);

    const menuText = `╭─── [ X-CORES COMMANDS ] ───>
│
│ 🟢 BOT IS ACTIVE
│ ◈ PREFIX: [  ${config.prefix}  ]
│ ◈ TOTAL COMMANDS: ${uniqueCmds.length}
│
├─╼ [ ALL COMMANDS ]
${uniqueCmds.join("\n")}
│
│ © POWERED BY X-CORES </>
╰─────────────────────────>`;

    await sock.sendMessage(
      from,
      {
        image: { url: imageUrl },
        caption: menuText
      },
      { quoted: msg }
    ).catch(async () => {
      await sock.sendMessage(from, { text: menuText }, { quoted: msg });
    });
  }
};
