let ctx = null;

function getCtx() {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) ctx = new AudioCtx();
  return ctx;
}

// Unlock AudioContext on first user interaction so chimes play immediately
if (typeof window !== "undefined") {
  const unlock = () => {
    const audio = getCtx();
    if (audio && audio.state === "suspended") {
      audio.resume().catch(() => {});
    }
  };
  window.addEventListener("pointerdown", unlock, { once: true, passive: true });
  window.addEventListener("keydown", unlock, { once: true, passive: true });
  window.addEventListener("mousemove", unlock, { once: true, passive: true });
  window.addEventListener("wheel", unlock, { once: true, passive: true });
}

function scheduleNote(audio, freq, startOffset, duration, volume, type, attack = 0.02) {
  const now = audio.currentTime + startOffset;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(volume, now + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(now);
  osc.stop(now + duration + 0.04);
}

function playNotes(notes) {
  const audio = getCtx();
  if (!audio) return;
  try {
    if (audio.state === "suspended") {
      audio.resume().catch(() => {});
    }
    notes.forEach(([freq, offset, dur, vol, type, attack]) =>
      scheduleNote(audio, freq, offset, dur, vol, type, attack)
    );
  } catch { /* ignore audio errors */ }
}

// Soft nature-inspired breeze + warm bamboo/wooden chime timed to the 0.9s lift-off
export function playSplashChime() {
  const audio = getCtx();
  if (!audio) return;
  const trigger = () => {
    try {
      // Gentle filtered breeze swell (0.7s)
      const length = Math.floor(audio.sampleRate * 0.7);
      const buffer = audio.createBuffer(1, length, audio.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = audio.createBufferSource();
      noise.buffer = buffer;

      const filter = audio.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(750, audio.currentTime);
      filter.Q.setValueAtTime(1.2, audio.currentTime);

      const breezeGain = audio.createGain();
      breezeGain.gain.setValueAtTime(0.0001, audio.currentTime);
      breezeGain.gain.linearRampToValueAtTime(0.075, audio.currentTime + 0.12);
      breezeGain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.7);

      noise.connect(filter);
      filter.connect(breezeGain);
      breezeGain.connect(audio.destination);
      noise.start(audio.currentTime);
      noise.stop(audio.currentTime + 0.72);

      // Warm wooden/bamboo pentatonic wind-chime notes timed inside the 0.9s lift
      [
        [349.23, 0.0, 0.55, 0.2, "triangle", 0.015],
        [440.0, 0.09, 0.6, 0.18, "sine", 0.015],
        [523.25, 0.18, 0.65, 0.16, "sine", 0.02],
        [659.25, 0.28, 0.75, 0.13, "sine", 0.02],
      ].forEach(([freq, offset, dur, vol, type, attack]) =>
        scheduleNote(audio, freq, offset, dur, vol, type, attack)
      );
    } catch { /* ignore audio errors */ }
  };

  if (audio.state === "suspended") {
    audio.resume().then(trigger).catch(() => {});
  } else {
    trigger();
  }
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
