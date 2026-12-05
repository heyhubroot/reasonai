"use client";

import { useEffect, useState } from "react";
import { SectionHead } from "./ui";
import { AppShell, icons, type NavId } from "./product/AppShell";
import { PauseButton, useDemoClock } from "./product/useDemoClock";

type Stat = { l: string; n: string; d: string; up: number[] };
type Row = [name: string, sub: string, num: string, progress: number, status: string, tone: "go" | "mid" | "lo"];
type Board = { tab: string; title: string; stats: Stat[]; cols: [string, string, string, string, string]; rows: Row[] };

/** Deterministic little bar series that trends up (or down), so server and client agree. */
const series = (seed: number, trend = 1) =>
  Array.from({ length: 12 }, (_, i) => {
    const wobble = ((seed * (i + 3) * 37) % 23) / 23;
    return Math.max(0.12, Math.min(1, 0.3 + trend * i * 0.055 + wobble * 0.35));
  });

const boards: Record<NavId, Board> = {
  overview: {
    tab: "Overview",
    title: "Overview",
    stats: [
      { l: "Prospects analyzed", n: "247", d: "+38 vs last 30 days", up: series(3) },
      { l: "High-fit", n: "64", d: "+11 vs last 30 days", up: series(5) },
      { l: "Positive replies", n: "12", d: "+5 vs last 30 days", up: series(7) },
      { l: "Meetings booked", n: "7", d: "+4 vs last 30 days", up: series(11) },
    ],
    cols: ["Campaign", "Segment", "Prospects", "Reply progress", "Status"],
    rows: [
      ["Dental Practice Expansion", "Dental, 2+ sites", "247", 0.74, "Active", "go"],
      ["Booking Software Switch", "Orthodontics", "118", 0.46, "Active", "go"],
      ["New COO Outreach", "Multi-site groups", "64", 0.88, "Active", "go"],
      ["Hiring Signal", "Practice managers", "190", 0.22, "Draft", "mid"],
    ],
  },
  prospects: {
    tab: "Prospects",
    title: "Prospects",
    stats: [
      { l: "High-fit", n: "64", d: "Fit 80 and above", up: series(2) },
      { l: "Worth a look", n: "120", d: "Fit 60 to 79", up: series(4) },
      { l: "Not now", n: "816", d: "Kept, not contacted", up: series(6, -0.4) },
      { l: "Average fit", n: "71", d: "+6 since last import", up: series(8) },
    ],
    cols: ["Prospect", "City", "Signal age", "ICP fit", "Status"],
    rows: [
      ["BrightSmile Dental", "Austin, TX", "18d", 0.94, "Qualified", "go"],
      ["Harbor Family Dentistry", "Tampa, FL", "6d", 0.88, "Qualified", "go"],
      ["Northgate Dental Partners", "Phoenix, AZ", "22d", 0.84, "Qualified", "go"],
      ["Maple Street Smiles", "Boise, ID", "—", 0.42, "Not now", "lo"],
    ],
  },
  intelligence: {
    tab: "Intelligence",
    title: "Signals across your prospects",
    stats: [
      { l: "New this week", n: "48", d: "+14 vs last week", up: series(9) },
      { l: "Hiring", n: "19", d: "Job posts, careers pages", up: series(12) },
      { l: "New locations", n: "11", d: "Maps, local news", up: series(13) },
      { l: "Leadership", n: "7", d: "LinkedIn, press", up: series(15) },
    ],
    cols: ["Company", "Signal", "Found", "Relevance", "Status"],
    rows: [
      ["BrightSmile Dental", "Opened a second location", "18d", 0.92, "In campaign", "go"],
      ["Harbor Family Dentistry", "Hiring a practice manager", "6d", 0.81, "New", "mid"],
      ["Northgate Dental Partners", "New COO from a 40-site group", "22d", 0.86, "In campaign", "go"],
      ["Lakeview Orthodontics", "Switched booking software", "31d", 0.63, "New", "mid"],
    ],
  },
  campaigns: {
    tab: "Campaigns",
    title: "Campaigns",
    stats: [
      { l: "Active campaigns", n: "12", d: "+3 vs last 30 days", up: series(14) },
      { l: "Emails sent", n: "386", d: "Every one with a reason", up: series(16) },
      { l: "Waiting for review", n: "9", d: "Low-confidence drafts", up: series(17, -0.3) },
      { l: "Reply rate", n: "21%", d: "+8 pts vs your baseline", up: series(19) },
    ],
    cols: ["Campaign", "Opens with", "Sent", "Sequence progress", "Status"],
    rows: [
      ["Dental Practice Expansion", "The signal", "142", 0.68, "Active", "go"],
      ["Booking Software Switch", "The pain", "88", 0.41, "Active", "go"],
      ["New COO Outreach", "A peer", "56", 0.9, "Active", "go"],
      ["Hiring Signal", "The signal", "0", 0.05, "Review", "mid"],
    ],
  },
  replies: {
    tab: "Replies",
    title: "Replies",
    stats: [
      { l: "Replies", n: "38", d: "+12 vs last 30 days", up: series(21) },
      { l: "Interested", n: "12", d: "Reached you first", up: series(22) },
      { l: "Not now", n: "15", d: "Follow-up scheduled", up: series(23) },
      { l: "Unsubscribed", n: "2", d: "−3 vs last 30 days", up: series(25, -0.5) },
    ],
    cols: ["From", "Company", "Intent", "Confidence", "Status"],
    rows: [
      ["Dr. Priya Raman", "BrightSmile Dental", "Meeting request", 0.96, "Interested", "go"],
      ["Marcus Lee", "Northgate Dental", "Asked for pricing", 0.82, "Interested", "go"],
      ["Jenna Ortiz", "Harbor Family", "Try again in Q3", 0.74, "Not now", "mid"],
      ["Office inbox", "Lakeview Ortho", "Out of office", 0.9, "Auto", "lo"],
    ],
  },
  analytics: {
    tab: "Analytics",
    title: "Pipeline from outbound",
    stats: [
      { l: "Conversations", n: "12", d: "From 1,000 names", up: series(27) },
      { l: "Meetings booked", n: "7", d: "In 3 weeks", up: series(29) },
      { l: "Proposals out", n: "3", d: "$41k in pipeline", up: series(31) },
      { l: "Hours saved", n: "46", d: "Research you didn’t do", up: series(33) },
    ],
    cols: ["Deal", "Stage", "Value", "Progress", "Status"],
    rows: [
      ["BrightSmile Dental", "Proposal", "$18,000", 0.78, "On track", "go"],
      ["Northgate Dental Partners", "Discovery call", "$14,500", 0.45, "On track", "go"],
      ["Harbor Family Dentistry", "Meeting booked", "$8,500", 0.3, "Booked", "mid"],
      ["Crestline Dental Group", "Follow-up", "$6,000", 0.15, "Nurture", "lo"],
    ],
  },
};

const order: NavId[] = ["overview", "prospects", "intelligence", "campaigns", "replies", "analytics"];
const tones = ["indigo", "peach", "violet", "green"];
const STEP_MS = 6000;

/** The results, shown as the product shows them: tab through the dashboard and watch the numbers move. */
export function Results() {
  const { ref, wait, paused, setPaused, inView, reduce } = useDemoClock<HTMLElement>();
  const [tab, setTab] = useState<NavId>("overview");
  const [auto, setAuto] = useState(true);
  const b = boards[tab];
  const running = auto && !reduce;

  useEffect(() => {
    if (!running) return;
    const alive = { on: true };
    (async () => {
      await wait(STEP_MS, alive);
      if (alive.on) setTab((t) => order[(order.indexOf(t) + 1) % order.length]);
    })();
    return () => {
      alive.on = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, running]);

  const pick = (t: NavId) => {
    setAuto(false);
    setTab(t);
  };

  return (
    <section className="rs-sec" ref={ref} aria-labelledby="rs-results-title">
      <div className="rs-wrap">
        <SectionHead title="Better signals. Better conversations." align="center" id="rs-results-title">
          One sample campaign, from the list you already had to seven sales conversations. Click around, it’s the product.
        </SectionHead>
      </div>

      <div className="rs-wrap rs-wrap--wide db">
        <div className="db__tabs" role="tablist" aria-label="Dashboard">
          {order.map((t) => (
            <button key={t} type="button" role="tab" aria-selected={tab === t} aria-controls="db-panel" className={tab === t ? "is-on" : undefined} onClick={() => pick(t)}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                {icons[t]}
              </svg>
              {boards[t].tab}
              {tab === t && running && <i key={tab} className={`db__progress${paused || !inView ? " is-paused" : ""}`} style={{ animationDuration: `${STEP_MS}ms` }} />}
            </button>
          ))}
        </div>

        <div className="db__stage">
          <div className="db__bars db__bars--l" aria-hidden="true">
            {Array.from({ length: 9 }, (_, i) => (
              <i key={i} style={{ ["--i" as string]: i }} />
            ))}
          </div>

          <AppShell view={tab} onNav={pick} className="db__app">
            <div className="db__main" id="db-panel" role="tabpanel" key={tab}>
              <header className="db__head">
                <strong>{b.title}</strong>
                <span className="db__search">Search</span>
              </header>

              <div className="db__stats">
                {b.stats.map((s, k) => (
                  <div key={s.l} className={`db__stat db__stat--${tones[k]}`}>
                    <span>{s.l}</span>
                    <b>{s.n}</b>
                    <small>{s.d}</small>
                    <span className="db__spark" aria-hidden="true">
                      {s.up.map((h, j) => (
                        <i key={j} style={{ ["--h" as string]: h, ["--j" as string]: j }} />
                      ))}
                    </span>
                  </div>
                ))}
              </div>

              <table className="db__table">
                <thead>
                  <tr>
                    {b.cols.map((c) => (
                      <th key={c}>{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.rows.map(([name, sub, num, p, status, tone], k) => (
                    <tr key={name} style={{ ["--k" as string]: k }}>
                      <td>{name}</td>
                      <td>{sub}</td>
                      <td>{num}</td>
                      <td>
                        <span className="db__meter">
                          <i style={{ ["--p" as string]: p }} />
                        </span>
                      </td>
                      <td>
                        <span className={`db__pill db__pill--${tone}`}>{status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AppShell>

          <div className="db__bars db__bars--r" aria-hidden="true">
            {Array.from({ length: 9 }, (_, i) => (
              <i key={i} style={{ ["--i" as string]: i }} />
            ))}
          </div>
        </div>

        <div className="db__foot">
          <p>Sample workspace shown throughout this page. Illustrative, not customer results.</p>
          {running && <PauseButton paused={paused} onToggle={() => setPaused((x) => !x)} label="dashboard" />}
        </div>
      </div>
    </section>
  );
}
