"use client";

import { useState } from "react";
import { GradientStage } from "../ui";
import { AppShell, ViewSwap, icons, type NavId } from "./AppShell";

/** Each feature opens its screen in the live app below. */
const feats: { id: NavId; title: string; copy: string }[] = [
  { id: "overview", title: "See the whole pipeline", copy: "Prospects, signals and campaigns on one screen." },
  { id: "prospects", title: "Rank every prospect", copy: "Fit scores with the evidence behind them." },
  { id: "campaigns", title: "Build the campaign", copy: "Sequences that wait for your review." },
  { id: "replies", title: "Answer the right replies", copy: "Sorted by intent, interested first." },
];
import { AnalyticsView, CampaignView, IntelligenceView, OverviewView, ProspectsView, RepliesView } from "./views";

/** The whole app, clickable. Picking a prospect opens its intelligence, like the real thing would. */
export function Workspace() {
  const [view, setView] = useState<NavId>("overview");
  const [prospect, setProspect] = useState("brightsmile");

  return (
    <section className="rs-sec" id="product" aria-labelledby="rs-ws-title">
      <div className="rs-wrap">
        <div className="ws-head">
          <div>
            <p className="ws-eyebrow">Your workspace</p>
            <h2 className="rs-h2" id="rs-ws-title">
              Everything your outbound team needs, in one place.
            </h2>
          </div>
          <ul className="ws-feats">
            {feats.map((f) => (
              <li key={f.id}>
                <button type="button" aria-pressed={view === f.id} onClick={() => setView(f.id)}>
                  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                    {icons[f.id]}
                  </svg>
                  <strong>{f.title}</strong>
                  <span>{f.copy}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="rs-wrap rs-wrap--wide">
        <GradientStage tone="sky" className="ws-stage">
          <p className="ws-hint">This is the product. Use the sidebar.</p>
          <AppShell view={view} onNav={setView} className="ws-app">
            <ViewSwap k={view === "intelligence" ? `intel-${prospect}` : view}>
              {view === "overview" && <OverviewView />}
              {view === "prospects" && (
                <ProspectsView
                  selected={prospect}
                  onSelect={(id) => {
                    setProspect(id);
                    setView("intelligence");
                  }}
                />
              )}
              {view === "intelligence" && <IntelligenceView prospectId={prospect} />}
              {view === "campaigns" && <CampaignView />}
              {view === "replies" && <RepliesView />}
              {view === "analytics" && <AnalyticsView />}
            </ViewSwap>
          </AppShell>
        </GradientStage>
      </div>
    </section>
  );
}
