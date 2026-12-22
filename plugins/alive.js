const config = require("../config");

module.exports = {
  commands: ["alive"],
  description: "Check if bot is online",
  async run({ sock, from, msg }) {
    // ඔයාට ඕනම Image URL එකක් මෙතනට දාන්න පුළුවන්
    const imageUrl = "https://i.ibb.co/C0VfXfM/zanta-banner.jpg"; 

    const aliveText = `╭─── [ X-CORES BOT ] ───>
│
│ 🟢 BOT IS ONLINE NOW!
│
│ ◈ PREFIX: [  ${config.prefix}  ]
│ ◈ MODE: public
│ ◈ SPEED: Active & Fast ⚡
│
│ © POWERED BY X-CORES </>
╰───────────────────────>`;

    await sock.sendMessage(
      from,
      {
        image: { url: imageUrl },
        caption: aliveText
      },
      { quoted: msg }
    ).catch(async () => {
      // Image එක load වුණේ නැත්නම් text එක විතරක් යවන්න fallback එකක්
      await sock.sendMessage(from, { text: aliveText }, { quoted: msg });
    });
  }
};
