"use client";

import { useEffect, useRef, useState } from "react";
import { PauseButton, useDemoClock } from "./product/useDemoClock";

/** Illustrative personas for a concept product: photos are generated, quotes are written for the page. */
const stories = [
  {
    id: "amara",
    stat: "7 sales calls in 3 weeks",
    quote: "I stopped writing “just checking in.” Every email has a reason now, and people actually answer.",
    name: "Amara O.",
    role: "Founder, Northpoint Growth",
  },
  {
    id: "leo",
    stat: "3 hours a day back",
    quote: "Research used to eat my mornings. Now I open Reason and the why is already sitting there.",
    name: "Leo M.",
    role: "SDR lead, B2B software",
  },
  {
    id: "sofia",
    stat: "29% positive replies",
    quote: "We sell to dental groups. Knowing who just opened a second office changed every first line we write.",
    name: "Sofia R.",
    role: "Founder, practice software",
  },
  {
    id: "ravi",
    stat: "64 of 1,000 worth calling",
    quote: "It told me who not to email. Honestly, that alone was worth it.",
    name: "Ravi K.",
    role: "Independent consultant",
  },
  {
    id: "mei",
    stat: "0 emails sent blind",
    quote: "Nothing goes out unless Reason can say why. Our domain has never looked healthier.",
    name: "Mei T.",
    role: "RevOps manager",
  },
];

const n = stories.length;
const ROTATE_MS = 5000;

/**
 * Customer stories that rotate on their own. Every story is one element that morphs between a photo
 * frame and the open card as its position changes, so the whole row moves as one motion.
 */
export function Stories() {
  const { ref, wait, paused, setPaused, reduce } = useDemoClock<HTMLElement>();
  const [c, setC] = useState(0);
  const prev = useRef<number[]>([]);

  useEffect(() => {
    if (reduce) return;
    const alive = { on: true };
    (async () => {
      await wait(ROTATE_MS, alive);
      if (alive.on) setC((x) => (x + 1) % n);
    })();
    return () => {
      alive.on = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [c, reduce]);

  // position of each story relative to the open one: -2 … 2
  const pos = stories.map((_, i) => ((i - c + n + 2) % n) - 2);
  // a story wrapping from one end to the other jumps instead of flying across the card
  const jump = pos.map((p, i) => prev.current[i] !== undefined && Math.abs(p - prev.current[i]) > 1);
  useEffect(() => {
    prev.current = pos;
  });

  return (
    <section className="rs-sec cs" ref={ref} aria-labelledby="rs-cs-title">
      <div className="rs-wrap cs__head">
        <p className="cs__eyebrow">Stories</p>
        <h2 className="rs-h2" id="rs-cs-title">
          Built for people who sell on relevance.
        </h2>
      </div>

      <div className="cs__row">
        {stories.map((st, i) => {
          const p = pos[i];
          return (
            <article
              key={st.id}
              className={`cs__item${jump[i] ? " is-jump" : ""}`}
              data-pos={p}
              aria-hidden={p !== 0}
              onClick={p !== 0 ? () => setC(i) : undefined}
            >
              <img className="cs__photo" src={`/img/story-${st.id}.jpg`} alt={p === 0 ? `${st.name}, ${st.role}` : ""} />
              <div className="cs__copy">
                <p className="cs__stat">{st.stat}</p>
                <blockquote className="cs__quote">
                  <p>{st.quote}</p>
                  <footer>
                    <strong>{st.name}</strong> {st.role}
                  </footer>
                </blockquote>
              </div>
            </article>
          );
        })}
      </div>

      <div className="cs__nav">
        {stories.map((st, i) => (
          <button
            key={st.id}
            type="button"
            className={i === c ? "is-on" : undefined}
            onClick={() => setC(i)}
            aria-label={`Story ${i + 1}: ${st.name}`}
            aria-pressed={i === c}
          />
        ))}
        {!reduce && <PauseButton paused={paused} onToggle={() => setPaused((x) => !x)} label="stories" />}
      </div>
      <p className="cs__note">Illustrative stories for a concept product. Photos are generated.</p>
    </section>
  );
}
