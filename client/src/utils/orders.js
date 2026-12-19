const LAST_KEY = "aurel-last-order";
const HISTORY_KEY = "aurel-orders";

export function loadOrders() {
  try {
    const list = JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
    if (Array.isArray(list) && list.length > 0) return list;
    const last = JSON.parse(localStorage.getItem(LAST_KEY));
    return last ? [last] : [];
  } catch {
    return [];
  }
}

export function saveOrder(order) {
  if (!order?.id) return;
  try {
    localStorage.setItem(LAST_KEY, JSON.stringify(order));
    const existing = loadOrders().filter((o) => o.id !== order.id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify([order, ...existing].slice(0, 20)));
  } catch { /* ignore */ }
}
