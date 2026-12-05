"use client";

import { useEffect, useState } from "react";
import { GradientStage } from "../ui";
import { ViewSwap } from "./AppShell";
import { CampaignView, IntelligenceView, PersonalizeView, QualifyView, RepliesView } from "./views";
import { PauseButton, useDemoClock } from "./useDemoClock";

const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** face = who this step is about, so every step has a person behind it (photos are generated, not real people). */
const steps = [
  {
    id: "research",
    label: "Research",
    title: "Know what’s happening inside the company.",
    copy: "New locations, hiring, leadership changes, funding and technology, gathered from public sources and dated.",
    tone: "sky",
    icon: <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4M8 11h6M11 8v6" {...s} />,
    face: { img: ["priya"], org: "BrightSmile Dental", note: "Opened a second location · 18d ago" },
  },
  {
    id: "qualify",
    label: "Qualify",
    title: "Know who deserves your attention.",
    copy: "Every prospect is scored against your ideal customer profile, with the evidence shown and the potential pain spelled out.",
    tone: "lilac",
    icon: <path d="M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 11a1 1 0 1 0 1 1M13 11l7-7M17 4h3v3" {...s} />,
    face: { img: ["priya"], org: "BrightSmile Dental", note: "Fit 94 · two offices, one patient list" },
  },
  {
    id: "personalize",
    label: "Personalize",
    title: "Give every outreach a reason to exist.",
    copy: "Each sentence in the draft traces back to something real you learned about them. Hover a reason to see it.",
    tone: "dawn",
    icon: <path d="M4 20l4-1 11-11-3-3L5 16l-1 4ZM14 7l3 3M12 20h8" {...s} />,
    face: { img: ["priya"], org: "Dr. Priya Raman", note: "Line 1 ← the Round Rock opening" },
  },
  {
    id: "campaign",
    label: "Campaign",
    title: "Turn intelligence into a sequence.",
    copy: "Choose how messages open, who gets them and when. Anything Reason isn’t sure about waits for your review.",
    tone: "mint",
    icon: <path d="M4 12l16-8-6 16-2.5-6.5L4 12ZM11.5 13.5 20 4" {...s} />,
    face: { img: ["priya", "maya", "daniel", "ken"], org: "64 high-fit practices", note: "Each with its own opening line" },
  },
  {
    id: "replies",
    label: "Replies",
    title: "Know which conversations need you.",
    copy: "Replies are read and sorted by intent, so the interested ones reach you first with a suggested next step.",
    tone: "tide",
    icon: <path d="M4 5h16v11H9l-5 4V5ZM8 9h8M8 12h5" {...s} />,
    face: { img: ["priya"], org: "Dr. Priya Raman", note: "“Could you do Thursday afternoon?”" },
  },
] as const;

const STEP_MS = 7000;

/**
 * Guided tour: a row of icon tabs above one card. The active tab's blob slides along the row
 * and flows into the card through a neck, so tab and card read as one shape.
 * It advances on its own while on screen, and stops for good once the visitor picks a step.
 */
export function ProductTour() {
  const { ref, wait, paused, setPaused, inView, reduce } = useDemoClock<HTMLElement>();
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [tick, setTick] = useState(0); // restarts the progress ring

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
    setI((n + steps.length) % steps.length);
  };
  const running = auto && !reduce;

  return (
    <section className="rs-sec tour" id="tour" ref={ref} aria-labelledby="rs-tour-title">
      <div className="rs-wrap tour__head">
        <h2 className="rs-h2" id="rs-tour-title">
          From a name on a list to a reason to talk.
        </h2>
        <p className="rs-lede">Five steps Reason runs for every prospect, before you write a word.</p>
      </div>

      <div className="tour__nav">
        <button type="button" className="tour__arrow" onClick={() => pick(i - 1)} aria-label="Previous step">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" {...s} strokeWidth={2} />
          </svg>
        </button>
        <div className="tour__track" role="tablist" aria-label="Product tour" style={{ ["--i" as string]: i }}>
          <span className="tour__blob" aria-hidden="true">
            <svg className="tour__neck" viewBox="0 0 40 16" preserveAspectRatio="none">
              <path d="M0 16C11 16 12 0 15 0h10c3 0 4 16 15 16Z" />
            </svg>
            {running && (
              <svg key={tick} className={`tour__ring${paused || !inView ? " is-paused" : ""}`} viewBox="0 0 64 64" style={{ animationDuration: `${STEP_MS}ms` }}>
                <rect x="3" y="3" width="58" height="58" rx="22" pathLength={1} />
              </svg>
            )}
          </span>
          {steps.map((t, n) => (
            <button
              key={t.id}
              id={`tour-tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={n === i}
              aria-controls="tour-panel"
              aria-label={t.label}
              title={t.label}
              className={`tour__tab${n === i ? " is-on" : ""}`}
              onClick={() => pick(n)}
            >
              <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                {t.icon}
              </svg>
            </button>
          ))}
        </div>
        <button type="button" className="tour__arrow" onClick={() => pick(i + 1)} aria-label="Next step">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M9 5l7 7-7 7" {...s} strokeWidth={2} />
          </svg>
        </button>
      </div>

      <div className="rs-wrap rs-wrap--wide">
        <div className="tour__card" id="tour-panel" role="tabpanel" aria-labelledby={`tour-tab-${step.id}`}>
          <div className="tour__copy" key={step.id}>
            <p className="tour__tag">
              <span className="tour__tagicon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18">
                  {step.icon}
                </svg>
              </span>
              {step.label}
              <span className="tour__count">
                {i + 1} of {steps.length}
              </span>
            </p>
            <h3 className="tour__title">{step.title}</h3>
            <p className="tour__text">{step.copy}</p>
            <div className="tour__foot">
              <a href="#product" className="tour__link">
                Try it in the workspace <span aria-hidden="true">→</span>
              </a>
              {running && <PauseButton paused={paused} onToggle={() => setPaused((p) => !p)} label="tour" />}
            </div>
          </div>

          <GradientStage tone={step.tone} className="tour__stage">
            <div className="tour__person" key={`p-${step.id}`}>
              <span className="tour__faces">
                {step.face.img.map((f, n) => (
                  <img key={f} src={`/img/face-${f}.jpg`} alt="" width={44} height={44} style={{ ["--n" as string]: n }} />
                ))}
              </span>
              <span>
                <strong>{step.face.org}</strong>
                <small>{step.face.note}</small>
              </span>
            </div>
            <div className="pv-frame">
              <ViewSwap k={step.id}>
                {step.id === "research" && <IntelligenceView />}
                {step.id === "qualify" && <QualifyView />}
                {step.id === "personalize" && <PersonalizeView />}
                {step.id === "campaign" && <CampaignView />}
                {step.id === "replies" && <RepliesView />}
              </ViewSwap>
            </div>
          </GradientStage>
        </div>
      </div>
    </section>
  );
}
