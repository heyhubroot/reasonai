"use client";

import { useEffect, useState } from "react";
import { GradientStage } from "../ui";
import { ViewSwap } from "./AppShell";
import { CampaignView, IntelligenceView, PersonalizeView, QualifyView, RepliesView } from "./views";
import { PauseButton, useDemoClock } from "./useDemoClock";

const steps = [
  { id: "research", label: "Research", title: "Know what’s happening inside the company.", copy: "New locations, hiring, leadership changes, funding and technology, gathered from public sources and dated.", tone: "sky" },
  { id: "qualify", label: "Qualify", title: "Know who deserves your attention.", copy: "Every prospect is scored against your ideal customer profile, with the evidence shown and the potential pain spelled out.", tone: "lilac" },
  { id: "personalize", label: "Personalize", title: "Give every outreach a reason to exist.", copy: "Each sentence in the draft traces back to something real you learned about them. Hover a reason to see it.", tone: "dawn" },
  { id: "campaign", label: "Campaign", title: "Turn intelligence into a sequence.", copy: "Choose how messages open, who gets them and when. Anything Reason isn’t sure about waits for your review.", tone: "mint" },
  { id: "replies", label: "Replies", title: "Know which conversations need you.", copy: "Replies are read and sorted by intent, so the interested ones reach you first with a suggested next step.", tone: "tide" },
] as const;

const STEP_MS = 7000;

/**
 * Guided tour, Cliental-style: product on the left, steps on the right. It advances on its own
 * while on screen, and stops for good once the visitor picks a step.
 */
export function ProductTour() {
  const { ref, wait, paused, setPaused, inView, reduce } = useDemoClock<HTMLElement>();
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [tick, setTick] = useState(0); // restarts the progress bar

  useEffect(() => {
    if (!auto || reduce) return;
    const alive = { on: true };
    (async () => {
      await wait(STEP_MS, alive);
      if (alive.on) {
        setI((x) => (x + 1) % steps.length);
        setTick((t) => t + 1);
      }
    })();
    return () => {
      alive.on = false;
    };
    // wait is stable in behaviour; rerun per step
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, auto, reduce, tick]);

  const step = steps[i];
  const pick = (n: number) => {
    setAuto(false);
    setI(n);
  };

  return (
    <section className="rs-sec tour" id="tour" ref={ref} aria-labelledby="rs-tour-title">
      <div className="rs-wrap tour__grid">
        <GradientStage tone={step.tone} className="tour__stage">
          <div className="pv-frame" id="tour-panel" role="tabpanel" aria-labelledby={`tour-tab-${step.id}`}>
            <ViewSwap k={step.id}>
              {step.id === "research" && <IntelligenceView />}
              {step.id === "qualify" && <QualifyView />}
              {step.id === "personalize" && <PersonalizeView />}
              {step.id === "campaign" && <CampaignView />}
              {step.id === "replies" && <RepliesView />}
            </ViewSwap>
          </div>
        </GradientStage>

        <div className="tour__side">
          <h2 className="rs-h2" id="rs-tour-title">
            From a name on a list to a reason to talk.
          </h2>
          <div className="tour__list" role="tablist" aria-orientation="vertical" aria-label="Product tour">
            {steps.map((s, n) => (
              <button
                key={s.id}
                id={`tour-tab-${s.id}`}
                type="button"
                role="tab"
                aria-selected={n === i}
                aria-controls="tour-panel"
                className={`tour__item${n === i ? " is-on" : ""}`}
                onClick={() => pick(n)}
              >
                <span className="tour__label">{s.label}</span>
                {n === i && (
                  <span className="tour__body">
                    <strong>{s.title}</strong>
                    <span>{s.copy}</span>
                  </span>
                )}
                {n === i && auto && !reduce && (
                  <i key={tick} className={`tour__progress${paused || !inView ? " is-paused" : ""}`} style={{ animationDuration: `${STEP_MS}ms` }} aria-hidden="true" />
                )}
              </button>
            ))}
          </div>
          <p className="tour__mcopy" aria-hidden="true">
            <strong>{step.title}</strong> {step.copy}
          </p>
          {auto && !reduce && <PauseButton paused={paused} onToggle={() => setPaused((p) => !p)} label="tour" />}
        </div>
      </div>
    </section>
  );
}
