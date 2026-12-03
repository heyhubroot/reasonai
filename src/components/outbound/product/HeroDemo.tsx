"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Fit } from "../ui";
import { SignalIcon } from "../SignalIcon";
import { AppShell, ViewSwap, type NavId } from "./AppShell";
import { AnimatedCursor } from "./AnimatedCursor";
import { CampaignView, EmailView, OverviewView, ProspectsView } from "./views";
import { campaign, email } from "./data";
import { PauseButton, useDemoClock } from "./useDemoClock";

type Phase = "overview" | "list" | "analyze" | "compose" | "campaign";

const research = ["Reading their website", "Checking hiring pages", "Matching your ICP"];

/**
 * Scripted product demo: the cursor opens Prospects, picks BrightSmile Dental, watches the AI
 * analysis land, generates outreach and adds it to the campaign. Then it loops.
 */
export function HeroDemo() {
  const { ref, wait, paused, setPaused, reduce } = useDemoClock<HTMLDivElement>();
  const [phase, setPhase] = useState<Phase>(reduce ? "analyze" : "overview");
  const [reveal, setReveal] = useState(reduce ? 4 : 0);
  const [typed, setTyped] = useState(0);
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    if (reduce) {
      // no motion: show the finished analysis as a still
      setPhase("analyze");
      setReveal(4);
      return;
    }
    const alive = { on: true };
    const root = () => ref.current;

    const move = async (id: string) => {
      const el = root()?.querySelector<HTMLElement>(`[data-cursor="${id}"]`);
      const box = root()?.getBoundingClientRect();
      // target hidden (e.g. sidebar on mobile): skip the pointer, keep the story going
      if (!el || !box || el.offsetParent === null) {
        setCursor((c) => ({ ...c, visible: false }));
        return wait(500, alive);
      }
      const r = el.getBoundingClientRect();
      setCursor({ x: r.left - box.left + Math.min(r.width * 0.5, 60), y: r.top - box.top + r.height * 0.55, visible: true });
      await wait(900, alive);
    };
    const click = async () => {
      setClicks((c) => c + 1);
      await wait(260, alive);
    };

    (async () => {
      while (alive.on) {
        setPhase("overview");
        setReveal(0);
        setTyped(0);
        const box = root()?.getBoundingClientRect();
        if (box) setCursor({ x: box.width * 0.62, y: box.height * 0.7, visible: true });
        await wait(1600, alive);

        await move("nav-prospects");
        await click();
        setPhase("list");
        await wait(900, alive);

        await move("row-brightsmile");
        await click();
        setPhase("analyze");
        setCursor((c) => ({ ...c, x: c.x + 40, y: c.y + 60 }));
        for (let i = 1; i <= 4; i++) {
          await wait(i === 1 ? 1500 : 750, alive);
          setReveal(i);
        }
        await wait(700, alive);

        await move("generate");
        await click();
        setPhase("compose");
        for (let i = 0; i <= email.body.length; i += 4) {
          setTyped(i);
          await wait(40, alive);
        }
        setTyped(email.body.length);
        await wait(700, alive);

        await move("add-campaign");
        await click();
        setPhase("campaign");
        setCursor((c) => ({ ...c, visible: false }));
        await wait(3800, alive);
      }
    })();
    return () => {
      alive.on = false;
    };
    // the script owns its loop; restarting it on every render would reset the story
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  const view: NavId = phase === "overview" ? "overview" : phase === "campaign" ? "campaigns" : "prospects";

  return (
    <div className="hd">
      <div
        className="hd__frame"
        ref={ref}
        role="img"
        aria-label="Product demo: Reason picks BrightSmile Dental from the prospect list, scores it 94% ICP fit, finds that it opened a second location 18 days ago, recommends an angle, writes the outreach email and adds it to the campaign."
      >
        <div aria-hidden="true" className="hd__inner">
          <AppShell view={view}>
            <div className="hd__bar">
              <span>
                <span className="rs-crumb">Campaigns</span> {campaign.name}
              </span>
              <span className="rs-live">
                <span /> {phase === "analyze" && reveal < 1 ? "Analyzing…" : "Up to date"}
              </span>
            </div>
            <ViewSwap k={view} className="hd__view">
              {view === "overview" && <OverviewView />}
              {view === "prospects" && (
                <div className={`hd__split${phase !== "list" ? " is-open" : ""}`}>
                  <ProspectsView selected={phase === "list" ? undefined : "brightsmile"} />
                  <AnimatePresence>
                    {phase !== "list" && (
                      <m.div
                        className="hd__detail"
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 24 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <Detail reveal={reveal} />
                        <AnimatePresence>
                          {phase === "compose" && (
                            <m.div
                              className="hd__compose"
                              initial={{ opacity: 0, y: 30 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            >
                              <EmailView typed={typed} onAdd />
                            </m.div>
                          )}
                        </AnimatePresence>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
              {view === "campaigns" && (
                <div className="hd__camp">
                  <CampaignView highlight="brightsmile" />
                  <m.p className="hd__toast" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.4 }}>
                    <span className="pv-dot pv-dot--go" /> BrightSmile Dental added · sends Tue 8:00am
                  </m.p>
                </div>
              )}
            </ViewSwap>
          </AppShell>
          {!reduce && <AnimatedCursor {...cursor} clicks={clicks} />}
        </div>
      </div>
      {!reduce && <PauseButton paused={paused} onToggle={() => setPaused((p) => !p)} label="product demo" />}
    </div>
  );
}

function Detail({ reveal }: { reveal: number }) {
  const show = (n: number) => ({ initial: false as const, animate: { opacity: reveal >= n ? 1 : 0, y: reveal >= n ? 0 : 8 }, transition: { duration: 0.4 } });
  return (
    <div className="hd-d">
      <div className="hd-d__head">
        <div>
          <h4>BrightSmile Dental</h4>
          <p>Austin, TX · 2 locations · 14 staff</p>
        </div>
        <m.div className="hd-d__fit" {...show(1)}>
          <Fit value={94} size={50} />
          <small>ICP fit</small>
        </m.div>
      </div>

      {reveal < 1 ? (
        <ul className="hd-d__scan">
          {research.map((r, i) => (
            <li key={r} style={{ animationDelay: `${i * 0.4}s` }}>
              <span className="hd-spin" /> {r}
            </li>
          ))}
        </ul>
      ) : (
        <>
          <m.div className="hd-d__block" {...show(2)}>
            <p className="rs-k">Signal</p>
            <p className="hd-d__signal">
              <span className="rs-sig-ic">
                <SignalIcon kind="location" />
              </span>
              Opened a second location 18 days ago.
            </p>
            <p className="rs-src">Source: Google Business Profile · Round Rock, TX</p>
          </m.div>
          <m.div className="hd-d__block" {...show(3)}>
            <p className="rs-k">Recommended angle</p>
            <p className="pv-serif">Patient reactivation automation.</p>
          </m.div>
          <m.div className="hd-d__block" {...show(3)}>
            <p className="rs-k">Why now</p>
            <p>Two front desks, one patient list. Recall and follow-up usually split across locations in the first 90 days.</p>
          </m.div>
        </>
      )}

      <div className="hd-d__foot">
        <span className={`rs-gen${reveal >= 4 ? "" : " is-wait"}`} data-cursor="generate">
          Generate outreach
        </span>
      </div>
    </div>
  );
}
