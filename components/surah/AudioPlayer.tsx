"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
const STYLE_ORDER = ["murattal", "mujawwad", "muallim"];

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

  // Reciters grouped by style, in canonical order.
  const byStyle = useMemo(() => {
    const groups = new Map<string, Reciter[]>();
    for (const r of reciters) {
      const s = r.style ?? "murattal";
      (groups.get(s) ?? groups.set(s, []).get(s)!).push(r);
    }
    return [...groups.entries()].sort(
      (a, b) => STYLE_ORDER.indexOf(a[0]) - STYLE_ORDER.indexOf(b[0])
    );
  }, [reciters]);

  // Restore last-chosen reciter (guest preference).
  useEffect(() => {
    const saved = Number(localStorage.getItem(LS_KEY));
    if (saved && reciters.some((r) => r.id === saved)) setReciterId(saved);
  }, [reciters]);

  const reciter = reciters.find((r) => r.id === reciterId) ?? reciters[0];
  const activeStyle = reciter.style ?? "murattal";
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

  function pickStyle(style: string) {
    // Switch to the first reciter of the chosen style.
    const first = reciters.find((r) => (r.style ?? "murattal") === style);
    if (first) pickReciter(first.id);
  }

  function pickReciter(id: number) {
    setReciterId(id);
    localStorage.setItem(LS_KEY, String(id));
  }

  const currentGroup =
    byStyle.find(([s]) => s === activeStyle)?.[1] ?? [];

  return (
    <div className="player">
      <div className="player__row">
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
          className="player__style"
          value={activeStyle}
          onChange={(e) => pickStyle(e.target.value)}
          aria-label="Recitation style"
        >
          {byStyle.map(([s]) => (
            <option key={s} value={s}>
              {STYLE_LABEL[s] ?? s}
            </option>
          ))}
        </select>
      </div>

      {/* Reciters within the chosen style */}
      <div className="player__reciters">
        <span className="player__style-heading">{STYLE_LABEL[activeStyle]}</span>
        <div className="player__chips">
          {currentGroup.map((r) => (
            <button
              key={r.id}
              className="player__chip"
              data-active={r.id === reciterId}
              onClick={() => pickReciter(r.id)}
            >
              {r.name}
            </button>
          ))}
        </div>
      </div>

      <div className="player__now">{reciter.name}</div>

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
