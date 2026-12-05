"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Button, Fit, GradientStage } from "../ui";
import { SignalIcon } from "../SignalIcon";
import { email } from "./data";
import { PauseButton, useDemoClock } from "./useDemoClock";

const stages = ["Prospect", "Signal", "Intelligence", "Outreach", "Reply", "Conversation"];
const STAGE_MS = 2600;

/** The product's identity in one object: a spreadsheet row that becomes a booked conversation. */
export function FinalScene() {
  const { ref, wait, paused, setPaused, reduce } = useDemoClock<HTMLDivElement>();
  const [i, setI] = useState(reduce ? stages.length - 1 : 0);

  useEffect(() => {
    if (reduce) {
      setI(stages.length - 1);
      return;
    }
    const alive = { on: true };
    (async () => {
      await wait(i === stages.length - 1 ? STAGE_MS * 1.6 : STAGE_MS, alive);
      if (alive.on) setI((x) => (x + 1) % stages.length);
    })();
    return () => {
      alive.on = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, reduce]);

  return (
    <section className="rs-sec fin" id="start" aria-labelledby="rs-fin-title">
      <div className="rs-wrap rs-wrap--wide">
        <GradientStage tone="bloom" className="fin__stage">
          <h2 className="rs-h2 fin__title" id="rs-fin-title">
            Your next customer might already be on your list.
          </h2>
          <p className="fin__sub">Find the signal. Understand the opportunity. Start the conversation.</p>

          <div className="fin__scene" ref={ref}>
            <div className="fin__card" role="img" aria-label="One prospect moving through Reason: prospect, signal, intelligence, outreach, reply, conversation.">
              <AnimatePresence initial={false}>
                <m.div
                  key={i}
                  aria-hidden="true"
                  className="fin__content"
                  initial={{ opacity: 0, y: 14, scale: 0.98, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, scale: 0.98, filter: "blur(3px)" }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                  <SceneContent i={i} />
                </m.div>
              </AnimatePresence>
            </div>

            <ol className="fin__rail" aria-hidden="true">
              {stages.map((s, n) => (
                <li key={s} className={n < i ? "is-done" : n === i ? "is-on" : undefined}>
                  <i />
                  {s}
                </li>
              ))}
            </ol>
            {!reduce && <PauseButton paused={paused} onToggle={() => setPaused((p) => !p)} label="animation" />}
          </div>

          <Button href="#start" size="lg">
            Start building your campaign
          </Button>
        </GradientStage>
      </div>
    </section>
  );
}

function SceneContent({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="fs-row">
        <p className="rs-k">Row 118 of your list</p>
        <div className="fs-cells">
          <span>BrightSmile Dental</span>
          <span>Austin, TX</span>
          <span>Dental</span>
          <span>14 staff</span>
        </div>
      </div>
    );
  if (i === 1)
    return (
      <div className="fs-sig">
        <p className="rs-k">Signal detected</p>
        <p className="fs-big">
          <span className="rs-sig-ic">
            <SignalIcon kind="location" />
          </span>
          Opened a second location
        </p>
        <p className="rs-src">Round Rock, TX · 18 days ago</p>
      </div>
    );
  if (i === 2)
    return (
      <div className="fs-intel">
        <Fit value={94} size={64} />
        <div>
          <p className="rs-k">ICP fit · recommended angle</p>
          <p className="pv-serif">Patient reactivation + one follow-up list for both offices.</p>
        </div>
      </div>
    );
  if (i === 3)
    return (
      <div className="fs-mail">
        <p className="rs-k">Outreach</p>
        <p className="fs-subj">{email.subject}</p>
        <p className="fs-line">Congratulations on opening the Round Rock office last month…</p>
      </div>
    );
  if (i === 4)
    return (
      <div className="fs-reply">
        <img className="rs-avatar" src="/img/face-priya.jpg" alt="" width={36} height={36} />
        <div>
          <p className="fs-line">“This is timely. Could you do Thursday afternoon?”</p>
          <p className="fs-intent">
            <i className="rs-tone rs-tone--go" /> Interested · meeting request
          </p>
        </div>
      </div>
    );
  return (
    <div className="fs-meet">
      <div className="fs-cal">
        <small>Thu</small>
        <b>11</b>
      </div>
      <div>
        <p className="fs-subj">Intro call · BrightSmile × Northpoint</p>
        <p className="rs-src">2:00–2:30pm · Dr. Priya Raman, Dana, Sam</p>
        <p className="fs-intent">
          <i className="rs-tone rs-tone--go" /> Qualified conversation
        </p>
      </div>
    </div>
  );
}
