const RECENT_KEY = "aurel-recent";

export function loadRecentIds() {
  try {
    const raw = JSON.parse(localStorage.getItem(RECENT_KEY));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function recordRecentId(id) {
  if (!id) return;
  try {
    const prev = loadRecentIds().filter((x) => x !== id);
    localStorage.setItem(RECENT_KEY, JSON.stringify([id, ...prev].slice(0, 4)));
  } catch { /* ignore */ }
}
