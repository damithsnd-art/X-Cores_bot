const lastUsed = new Map();

function canRun(userId, cooldownMs = 2000) {
  const now = Date.now();
  const prev = lastUsed.get(userId) || 0;
  if (now - prev < cooldownMs) return false;
  lastUsed.set(userId, now);
  return true;
}

module.exports = { canRun };
