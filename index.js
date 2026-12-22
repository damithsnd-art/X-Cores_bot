require("dotenv").config();
const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion
} = require("@whiskeysockets/baileys");
const pino = require("pino");
const qrcode = require("qrcode-terminal");
const config = require("./config");
const { loadPlugins } = require("./lib/loader");
const { canRun } = require("./lib/ratelimit");

const commands = loadPlugins();

function extractText(m) {
  return (
    m.message?.conversation ||
    m.message?.extendedTextMessage?.text ||
    m.message?.imageMessage?.caption ||
    ""
  ).trim();
}

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState("./auth_info");
  const { version } = await fetchLatestBaileysVersion();

  const sock = makeWASocket({
    version,
    auth: state,
    logger: pino({ level: "silent" }),
    printQRInTerminal: false
  });

  const pairNumber = (process.env.PAIR_NUMBER || "").replace(/[^0-9]/g, "");

  if (pairNumber && !sock.authState.creds.registered) {
    setTimeout(async () => {
      try {
        const code = await sock.requestPairingCode(pairNumber);
        console.log(`PAIRING CODE for ${pairNumber}: ${code}`);
      } catch (err) {
        console.error("Pairing error:", err.message);
      }
    }, 3000);
  }

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("connection.update", ({ connection, lastDisconnect, qr }) => {
    if (qr && !pairNumber) {
      console.log("Scan this QR code:");
      qrcode.generate(qr, { small: true });
    }
    if (connection === "open") {
      console.log(`${config.botName} connected.`);
    }
    if (connection === "close") {
      const code = lastDisconnect?.error?.output?.statusCode;
      const shouldReconnect = code !== DisconnectReason.loggedOut;
      console.log("Disconnected. Reconnect:", shouldReconnect);
      if (shouldReconnect) setTimeout(startBot, 4000);
    }
  });

  sock.ev.on("messages.upsert", async ({ messages, type }) => {
    if (type !== "notify") return;
    const msg = messages[0];
    if (!msg?.message || msg.key.fromMe) return;

    const from = msg.key.remoteJid;
    const sender = msg.key.participant || from;
    const body = extractText(msg);
    if (!body.startsWith(config.prefix)) return;

    const [rawCmd, ...args] = body.slice(config.prefix.length).trim().split(/\s+/);
    const cmdName = (rawCmd || "").toLowerCase();
    const plugin = commands.get(cmdName);
    if (!plugin) return;

    if (!canRun(sender, config.cooldownMs)) return;

    try {
      await plugin.run({ sock, from, sender, msg, args, commands });
    } catch (err) {
      console.error("Command error:", err.message);
      await sock.sendMessage(from, { text: "Command failed." }, { quoted: msg });
    }
  });
}

startBot();
