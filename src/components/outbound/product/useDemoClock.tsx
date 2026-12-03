"use client";

import { useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/**
 * Shared timing for scripted demos: a `wait` that only counts down while the demo is on screen
 * and not paused, so scripts never run off-screen and resume exactly where they stopped.
 */
export function useDemoClock<T extends Element>() {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const live = useRef({ running: false });
  live.current.running = inView && !paused;

  const wait = (ms: number, alive: { on: boolean }) =>
    new Promise<void>((resolve) => {
      let left = ms;
      const tick = () => {
        if (!alive.on) return;
        if (live.current.running) left -= 40;
        if (left <= 0) resolve();
        else setTimeout(tick, 40);
      };
      setTimeout(tick, 40);
    });

  return { ref, wait, paused, setPaused, inView, reduce: !!reduce };
}

/** Pause control required for anything that moves on its own for more than 5 seconds. */
export function PauseButton({ paused, onToggle, label }: { paused: boolean; onToggle: () => void; label: string }) {
  return (
    <button type="button" className="pz" onClick={onToggle} aria-pressed={paused} aria-label={paused ? `Play ${label}` : `Pause ${label}`}>
      <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
        {paused ? <path d="M4 2.5v11l9-5.5-9-5.5Z" fill="currentColor" /> : <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" />}
      </svg>
      {paused ? "Play" : "Pause"}
    </button>
  );
}
