"use client";

import { useEffect, useState } from "react";
import { SectionHead } from "./ui";
import { PauseButton, useDemoClock } from "./product/useDemoClock";

/** A real sequence (list → conversations): every stage keeps only part of the one before. */
const steps = [
  { n: "1,000", label: "prospects", note: "Names, titles, company size. Where most outbound starts and stops." },
  { n: "1,000", label: "companies researched", note: "Websites, hiring pages, reviews, news, tech stack." },
  { n: "312", label: "with a recent signal", note: "Something changed that your offer is relevant to." },
  { n: "64", label: "qualified opportunities", note: "Match your ideal customer and have a reason to talk now." },
  { n: "12", label: "relevant conversations", note: "Replies from people who were glad you wrote." },
];

const COLS = 40;
const ROWS = 25;
const FACES = ["priya", "maya", "daniel", "ken"];

/**
 * Tier per dot: 1 = researched only, 2 = has a signal (312), 3 = qualified (64), 4 = conversation (12).
 * Seeded shuffle so server and client agree.
 */
const tiers = (() => {
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const order = Array.from({ length: COLS * ROWS }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const t = new Array<number>(order.length).fill(1);
  order.slice(0, 312).forEach((i) => (t[i] = 2));
  order.slice(0, 64).forEach((i) => (t[i] = 3));
  order.slice(0, 12).forEach((i) => (t[i] = 4));
  const faceAt = new Map(order.slice(0, FACES.length).map((i, k) => [i, FACES[k]]));
  return { t, faceAt };
})();

const STEP_MS = 3200;

export function Problem() {
  const { ref, wait, paused, setPaused, inView, reduce } = useDemoClock<HTMLElement>();
  const [s, setS] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || reduce) return;
    const alive = { on: true };
    (async () => {
      // linger on the 12 so the payoff lands
      await wait(s === steps.length - 1 ? STEP_MS * 2 : STEP_MS, alive);
      if (alive.on) setS((x) => (x + 1) % steps.length);
    })();
    return () => {
      alive.on = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s, auto, reduce]);

  const step = steps[s];
  const running = auto && !reduce;

  return (
    <section className="rs-sec rs-problem" id="how" ref={ref} aria-labelledby="rs-problem-title">
      <div className="rs-wrap rs-split">
        <div className="rs-problem__copy">
          <SectionHead title="Your prospect list isn’t the problem. Knowing what to do with it is." id="rs-problem-title">
            Most of any list was never going to buy. That’s fine. The few who will are already in there, and each step brings them closer.
          </SectionHead>

          <ol className="pf__steps">
            {steps.map((x, i) => (
              <li key={x.label}>
                <button
                  type="button"
                  className={i === s ? "is-on" : i < s ? "is-past" : undefined}
                  aria-pressed={i === s}
                  onClick={() => {
                    setAuto(false);
                    setS(i);
                  }}
                >
                  <b>{x.n}</b> {x.label}
                </button>
              </li>
            ))}
          </ol>
          {running && <PauseButton paused={paused} onToggle={() => setPaused((p) => !p)} label="funnel" />}
        </div>

        <figure className={`pf s${s}${inView ? " is-in" : ""}`} aria-label={`${step.n} ${step.label}`}>
          <div className="pf__field" aria-hidden="true">
            {tiers.t.map((t, i) => {
              const face = tiers.faceAt.get(i);
              return (
                <i key={i} className={`t${t}`} style={{ ["--d" as string]: `${(i % COLS) * 14 + Math.floor(i / COLS) * 8}ms` }}>
                  {face && <img src={`/img/face-${face}.jpg`} alt="" />}
                </i>
              );
            })}
          </div>

          <figcaption className="pf__cap" key={s}>
            <span className="pf__n">{step.n}</span>
            <span>
              <strong>{step.label}</strong>
              <small>{step.note}</small>
            </span>
          </figcaption>

          {s === steps.length - 1 && (
            <p className="pf__reply">
              <img src="/img/face-priya.jpg" alt="" width={32} height={32} />
              “This is timely. Could you do Thursday?”
            </p>
          )}
        </figure>
      </div>
    </section>
  );
}
