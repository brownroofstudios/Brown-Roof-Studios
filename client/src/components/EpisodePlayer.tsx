import { Pause, Play, Volume2 } from "lucide-react";
import { useEffect, useState } from "react";
import { getAudioSnapshot, loadAudio, seekAudio, subscribeAudio, toggleAudio, type AudioSnapshot } from "@/lib/audioManager";

export const SHARED_AUDIO_SRC = "/media/0e291ef358d685480d196a2dd51b214f.mp3";

function formatTime(value: number) {
  if (!Number.isFinite(value) || value < 0) return "00:00";
  const totalSeconds = Math.floor(value);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return hours > 0 ? `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}` : `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export default function EpisodePlayer({ compact = false, src = SHARED_AUDIO_SRC, title = "Why We Built the Roof", episodeLabel = "EP. 01" }: { compact?: boolean; src?: string; title?: string; episodeLabel?: string }) {
  const [audio, setAudio] = useState<AudioSnapshot>(() => getAudioSnapshot());
  useEffect(() => subscribeAudio(setAudio), []);
  const isCurrent = audio.src === src;
  const currentTime = isCurrent ? audio.currentTime : 0;
  const duration = isCurrent ? audio.duration : 0;
  const loaded = isCurrent && audio.loaded;
  const playing = isCurrent && audio.playing;
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const activate = () => { if (!isCurrent) loadAudio(src, title, episodeLabel, true); else toggleAudio(); };
  const seek = (value: number) => { if (!isCurrent) loadAudio(src, title, episodeLabel, false); seekAudio(value); };

  return <div className={`episode-player ${compact ? "compact" : ""}`}>
    <button className="player-toggle" onClick={activate} aria-label={playing ? "Pause current episode" : "Play current episode"}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>
    <div className="player-main"><div className="player-kicker"><span>Now under the roof</span><span>{episodeLabel} · {loaded ? formatTime(duration) : "Warming up…"}</span></div><strong>{title}</strong><div className="player-seek-wrap"><div className="player-track"><span style={{ width: `${progress}%` }} /></div><input className="player-seek" type="range" min="0" max={duration || 0} step="0.01" value={Math.min(currentTime, duration || 0)} onChange={(event) => seek(Number(event.target.value))} aria-label={`Seek ${title}`} disabled={!loaded || duration <= 0} /></div><div className="player-time"><span>{formatTime(currentTime)}</span><span>{loaded ? formatTime(duration) : "00:00"}</span></div><div className="player-wave" aria-hidden="true">{Array.from({ length: compact ? 18 : 28 }, (_, index) => <i key={index} style={{ height: `${22 + ((index * 17) % 55)}%` }} />)}</div></div>
    <div className="player-actions"><span>{playing ? "Playing" : loaded ? "Ready to play" : "Tap to play"}</span><Volume2 size={14} /></div>
  </div>;
}
