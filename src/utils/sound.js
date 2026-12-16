let ctx = null;

function getCtx() {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) ctx = new AudioCtx();
  return ctx;
}

// Unlock AudioContext on first user interaction so chimes play reliably
if (typeof window !== "undefined") {
  const unlock = () => {
    const audio = getCtx();
    if (audio && audio.state === "suspended") {
      audio.resume().catch(() => {});
    }
  };
  window.addEventListener("pointerdown", unlock, { once: true, passive: true });
  window.addEventListener("keydown", unlock, { once: true, passive: true });
}

function scheduleNote(audio, freq, startOffset, duration, volume, type) {
  const now = audio.currentTime + startOffset;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(now);
  osc.stop(now + duration + 0.04);
}

function playNotes(notes) {
  const audio = getCtx();
  if (!audio) return;
  const run = () => {
    try {
      notes.forEach(([freq, offset, dur, vol, type]) =>
        scheduleNote(audio, freq, offset, dur, vol, type)
      );
    } catch { /* ignore audio errors */ }
  };
  if (audio.state === "suspended") {
    audio.resume().then(run).catch(() => {});
  } else {
    run();
  }
}

// Minimal, serene 3-note botanical chord for the splash screen
export function playSplashChime() {
  playNotes([
    [392.0, 0.05, 0.55, 0.12, "sine"], // G4
    [493.88, 0.22, 0.55, 0.11, "sine"], // B4
    [587.33, 0.38, 0.75, 0.13, "triangle"], // D5
  ]);
}

// Warm two-note chime when adding to bag
export function playCartChime() {
  playNotes([
    [523.25, 0, 0.22, 0.2, "triangle"], // C5
    [659.25, 0.08, 0.32, 0.18, "sine"], // E5
  ]);
}

// Light airy chime when saving to wishlist
export function playWishlistChime() {
  playNotes([
    [783.99, 0, 0.2, 0.16, "sine"], // G5
    [987.77, 0.07, 0.28, 0.14, "sine"], // B5
  ]);
}

// Gentle celebratory chord when an order is placed
export function playOrderChime() {
  playNotes([
    [523.25, 0, 0.3, 0.14, "sine"], // C5
    [659.25, 0.1, 0.35, 0.14, "sine"], // E5
    [783.99, 0.2, 0.55, 0.15, "triangle"], // G5
  ]);
}
