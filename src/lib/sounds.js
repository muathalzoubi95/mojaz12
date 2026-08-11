// Lightweight sound helpers using the Web Audio API (no asset files needed).
let ctx = null;
function getCtx() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); }
    catch (e) { return null; }
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}

function tone(freq, duration, type = "sine", volume = 0.15, delay = 0) {
  const audio = getCtx();
  if (!audio) return;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  osc.connect(gain);
  gain.connect(audio.destination);
  const start = audio.currentTime + delay;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.start(start);
  osc.stop(start + duration);
}

export function unlockAudio() {
  // Browsers suspend AudioContext until a user gesture; call this on first click.
  const audio = getCtx();
  if (audio && audio.state === "suspended") audio.resume().catch(() => {});
}

export function playVisitorSound() {
  // Two-note rising chime
  tone(660, 0.15, "sine", 0.12, 0);
  tone(880, 0.2, "sine", 0.12, 0.12);
}

export function playCardSound() {
  // Crisp card-beep
  tone(1200, 0.08, "square", 0.08, 0);
  tone(1600, 0.1, "square", 0.08, 0.06);
}