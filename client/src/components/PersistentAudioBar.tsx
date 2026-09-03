import { Pause, Play, X } from "lucide-react";
import { useEffect, useState } from "react";
import { getAudioSnapshot, seekAudio, subscribeAudio, toggleAudio, type AudioSnapshot } from "@/lib/audioManager";

function formatTime(value: number) {
  if (!Number.isFinite(value) || value < 0) return "00:00";
  const totalSeconds = Math.floor(value);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return hours > 0 ? `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}` : `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export default function PersistentAudioBar() {
  const [audio, setAudio] = useState<AudioSnapshot>(() => getAudioSnapshot());
  useEffect(() => subscribeAudio(setAudio), []);
  if (!audio.src) return null;
  return <aside className="persistent-audio-bar" aria-label="Persistent podcast player">
    <button className="persistent-audio-toggle" onClick={toggleAudio} aria-label={audio.playing ? "Pause podcast" : "Play podcast"}>{audio.playing ? <Pause size={15} /> : <Play size={15} />}</button>
    <div className="persistent-audio-info"><span>{audio.episodeLabel}</span><strong>{audio.title}</strong><div className="persistent-audio-seek"><span style={{ width: `${audio.duration ? (audio.currentTime / audio.duration) * 100 : 0}%` }} /><input type="range" min="0" max={audio.duration || 0} step="0.01" value={Math.min(audio.currentTime, audio.duration || 0)} onChange={(event) => seekAudio(Number(event.target.value))} aria-label={`Seek ${audio.title}`} disabled={!audio.loaded} /></div></div>
    <span className="persistent-audio-time">{formatTime(audio.currentTime)} / {formatTime(audio.duration)}</span>
    <a className="persistent-audio-space" href="https://x.com/i/spaces" target="_blank" rel="noreferrer" aria-label="Open this podcast on X Spaces"><X size={14} /> <span>Open on X Spaces</span></a>
  </aside>;
}
