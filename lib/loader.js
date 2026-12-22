const fs = require("fs");
const path = require("path");

function loadPlugins(pluginsDir = path.join(__dirname, "../plugins")) {
  const commands = new Map();
  if (!fs.existsSync(pluginsDir)) return commands;

  const files = fs.readdirSync(pluginsDir).filter((f) => f.endsWith(".js"));
  for (const file of files) {
    const plugin = require(path.join(pluginsDir, file));
    if (plugin && Array.isArray(plugin.commands) && typeof plugin.run === "function") {
      for (const cmd of plugin.commands) {
        commands.set(cmd.toLowerCase(), plugin);
      }
    }
  }
  return commands;
}

module.exports = { loadPlugins };
