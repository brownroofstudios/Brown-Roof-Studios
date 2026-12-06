export type AudioSnapshot = {
  src: string;
  title: string;
  episodeLabel: string;
  currentTime: number;
  duration: number;
  playing: boolean;
  loaded: boolean;
};

const listeners = new Set<(snapshot: AudioSnapshot) => void>();
const audio = typeof window !== "undefined" ? new Audio() : null;
let snapshot: AudioSnapshot = { src: "", title: "", episodeLabel: "", currentTime: 0, duration: 0, playing: false, loaded: false };

function emit() { listeners.forEach((listener) => listener({ ...snapshot })); }
function sync() {
  if (!audio) return;
  snapshot = { ...snapshot, currentTime: audio.currentTime || 0, duration: Number.isFinite(audio.duration) ? audio.duration : snapshot.duration, playing: !audio.paused, loaded: audio.readyState >= 1 };
  emit();
}

if (audio) {
  audio.preload = "metadata";
  audio.addEventListener("loadedmetadata", sync);
  audio.addEventListener("durationchange", sync);
  audio.addEventListener("timeupdate", sync);
  audio.addEventListener("play", sync);
  audio.addEventListener("pause", sync);
  audio.addEventListener("ended", () => { snapshot = { ...snapshot, playing: false, currentTime: 0 }; emit(); });
}

export function subscribeAudio(listener: (snapshot: AudioSnapshot) => void) {
  listeners.add(listener);
  listener({ ...snapshot });
  return () => { listeners.delete(listener); };
}

export function getAudioSnapshot() { return { ...snapshot }; }

export function loadAudio(src: string, title: string, episodeLabel: string, autoplay = false) {
  if (!audio) return;
  const changed = audio.src !== new URL(src, window.location.href).href;
  if (changed) {
    audio.src = src;
    audio.currentTime = 0;
    snapshot = { src, title, episodeLabel, currentTime: 0, duration: 0, playing: false, loaded: false };
    audio.load();
  } else {
    snapshot = { ...snapshot, title, episodeLabel };
  }
  emit();
  if (autoplay) void audio.play().catch(() => undefined);
}

export function toggleAudio() {
  if (!audio || !snapshot.src) return;
  if (audio.paused) void audio.play().catch(() => undefined);
  else audio.pause();
}

export function seekAudio(value: number) {
  if (!audio || !Number.isFinite(value)) return;
  audio.currentTime = value;
  sync();
}

export function pauseAudio() { audio?.pause(); }

/** Fully stops playback and clears the current track, which hides the persistent player bar. */
export function closeAudio() {
  if (!audio) return;
  audio.pause();
  audio.removeAttribute("src");
  audio.load();
  snapshot = { src: "", title: "", episodeLabel: "", currentTime: 0, duration: 0, playing: false, loaded: false };
  emit();
}
