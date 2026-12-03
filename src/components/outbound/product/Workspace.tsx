"use client";

import { useState } from "react";
import { GradientStage, SectionHead } from "../ui";
import { AppShell, ViewSwap, type NavId } from "./AppShell";
import { AnalyticsView, CampaignView, IntelligenceView, OverviewView, ProspectsView, RepliesView } from "./views";

/** The whole app, clickable. Picking a prospect opens its intelligence, like the real thing would. */
export function Workspace() {
  const [view, setView] = useState<NavId>("overview");
  const [prospect, setProspect] = useState("brightsmile");

  return (
    <section className="rs-sec" id="product" aria-labelledby="rs-ws-title">
      <div className="rs-wrap">
        <SectionHead title="Everything your outbound team needs, in one place." align="center" id="rs-ws-title">
          Research the prospect. Find the signal. Build the campaign. Start the conversation.
        </SectionHead>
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
