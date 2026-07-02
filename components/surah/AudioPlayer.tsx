"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Play, Pause, ChevronDown } from "lucide-react";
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

function fmtTime(seconds: number): string {
  if (!isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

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
  const [duration, setDuration] = useState(0);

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
    setDuration(0);
  }, [src]);

  function toggle() {
    const a = audioRef.current;
    if (!a) return;
    if (playing) a.pause();
    else a.play();
  }

  function seek(fraction: number) {
    const a = audioRef.current;
    if (!a || !a.duration) return;
    a.currentTime = fraction * a.duration;
    setProgress(fraction);
  }

  function pickReciter(id: number) {
    setReciterId(id);
    localStorage.setItem(LS_KEY, String(id));
  }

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

        <input
          type="range"
          className="player__bar"
          min={0}
          max={1000}
          value={Math.round(progress * 1000)}
          onChange={(e) => seek(Number(e.target.value) / 1000)}
          aria-label="Seek within recitation"
          style={{ ["--pct" as string]: `${progress * 100}%` }}
        />

        <div className="player__picker">
          <span className="player__picker-label" aria-hidden>
            {STYLE_LABEL[activeStyle] ?? activeStyle}
            <ChevronDown size={16} />
          </span>
          <select
            className="player__reciter"
            value={reciterId}
            onChange={(e) => pickReciter(Number(e.target.value))}
            aria-label="Choose reciter"
          >
            {byStyle.map(([style, group]) => (
              <optgroup key={style} label={STYLE_LABEL[style] ?? style}>
                {group.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      <div className="player__now">
        {reciter.name}
        {duration > 0 && (
          <span className="player__time">
            {" · "}
            {fmtTime(progress * duration)} / {fmtTime(duration)}
          </span>
        )}
      </div>

      <audio
        ref={audioRef}
        src={src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => {
          const a = e.currentTarget;
          if (a.duration) setProgress(a.currentTime / a.duration);
        }}
      />
    </div>
  );
}
