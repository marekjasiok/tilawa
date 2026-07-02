"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause } from "lucide-react";
import type { Reciter } from "@/types";

const LS_KEY = "tlw-reciter";

// murattal = measured, teaching-paced; mujawwad = melodic, artful;
// muʿallim = call-and-response teaching style.
const STYLE_LABEL: Record<string, string> = {
  murattal: "Murattal",
  mujawwad: "Mujawwad",
  muallim: "Muʿallim",
};

export function AudioPlayer({
  reciters,
  surahNum,
}: {
  reciters: Reciter[];
  surahNum: number;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [reciterId, setReciterId] = useState<number>(reciters[0]?.id);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  // Restore last-chosen reciter (guest preference).
  useEffect(() => {
    const saved = Number(localStorage.getItem(LS_KEY));
    if (saved && reciters.some((r) => r.id === saved)) setReciterId(saved);
  }, [reciters]);

  const reciter = reciters.find((r) => r.id === reciterId) ?? reciters[0];
  const src = `${reciter.audio_base}/${String(surahNum).padStart(reciter.pad, "0")}.mp3`;

  // Reset when the source changes.
  useEffect(() => {
    setPlaying(false);
    setProgress(0);
  }, [src]);

  function toggle() {
    const a = audioRef.current;
    if (!a) return;
    if (playing) a.pause();
    else a.play();
  }

  function pickReciter(id: number) {
    setReciterId(id);
    localStorage.setItem(LS_KEY, String(id));
  }

  return (
    <div className="player">
      <button
        className="player__toggle"
        onClick={toggle}
        aria-label={playing ? "Pause recitation" : "Play recitation"}
      >
        {playing ? (
          <Pause size={20} fill="currentColor" stroke="none" />
        ) : (
          <Play size={20} fill="currentColor" stroke="none" />
        )}
      </button>

      <div
        className="player__bar"
        role="progressbar"
        aria-valuenow={Math.round(progress * 100)}
      >
        <div className="player__fill" style={{ width: `${progress * 100}%` }} />
      </div>

      <select
        className="player__reciter"
        value={reciterId}
        onChange={(e) => pickReciter(Number(e.target.value))}
        aria-label="Choose reciter"
      >
        {reciters.map((r) => (
          <option key={r.id} value={r.id}>
            {r.name}
            {r.style ? ` · ${STYLE_LABEL[r.style] ?? r.style}` : ""}
          </option>
        ))}
      </select>

      <audio
        ref={audioRef}
        src={src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => {
          const a = e.currentTarget;
          if (a.duration) setProgress(a.currentTime / a.duration);
        }}
      />
    </div>
  );
}
