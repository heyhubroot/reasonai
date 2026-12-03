"use client";

import { useState } from "react";
import { GradientStage, SectionHead } from "../ui";
import { ViewSwap } from "./AppShell";
import { AnalyticsView, EmailView, ReplyQueueView, SequenceView, SignalFeedView } from "./views";

const tabs = [
  { id: "research", label: "Research", note: "Signals across every prospect" },
  { id: "email", label: "Email", note: "Drafts written from the research" },
  { id: "campaign", label: "Campaign", note: "Follow-ups that react to what happened" },
  { id: "replies", label: "Replies", note: "Sorted by intent, with confidence" },
  { id: "analytics", label: "Analytics", note: "From list to conversations" },
] as const;

/** One workflow, five surfaces. Clicking a tab swaps the product view in the stage below. */
export function Channels() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("research");
  const active = tabs.find((t) => t.id === tab)!;

  return (
    <section className="rs-sec ch" aria-labelledby="rs-ch-title">
      <div className="rs-wrap">
        <SectionHead title="Meet every prospect with the context they expect." align="split" id="rs-ch-title">
          Your outreach shouldn’t live in one channel. Bring research, email, follow-ups and conversations together in one workflow.
        </SectionHead>

        <div className="ch__tabs" role="tablist" aria-label="Workflow surfaces">
          {tabs.map((t) => (
            <button
              key={t.id}
              id={`ch-tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              aria-controls="ch-panel"
              className={tab === t.id ? "is-on" : undefined}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rs-wrap rs-wrap--wide">
        <GradientStage tone="mint" className="ch__stage">
          <p className="ch__note" aria-live="polite">
            {active.note}
          </p>
          <div className="pv-frame ch__frame" id="ch-panel" role="tabpanel" aria-labelledby={`ch-tab-${tab}`}>
            <ViewSwap k={tab}>
              {tab === "research" && <SignalFeedView />}
              {tab === "email" && <EmailView />}
              {tab === "campaign" && <SequenceView />}
              {tab === "replies" && <ReplyQueueView />}
              {tab === "analytics" && <AnalyticsView />}
            </ViewSwap>
          </div>
        </GradientStage>
      </div>
    </section>
  );
}
