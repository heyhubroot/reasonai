"use client";

import { useState } from "react";
import { Fit } from "../ui";
import { CountUp } from "../CountUp";
import { SignalIcon, type SignalKind } from "../SignalIcon";
import { campaign, email, funnel, prospects } from "./data";

/* Every product screen the page shows. Each renders its own header so it works inside the app
   shell, a tour frame or a stage. Interactive bits only appear when a handler is passed. */

function Head({ title, meta, action }: { title: React.ReactNode; meta?: React.ReactNode; action?: React.ReactNode }) {
  return (
    <header className="pv-head">
      <div>
        <h3>{title}</h3>
        {meta && <p>{meta}</p>}
      </div>
      {action}
    </header>
  );
}

export function Stats() {
  return (
    <dl className="pv-stats">
      {campaign.stats.map((s) => (
        <div key={s.l}>
          <dt>{s.l}</dt>
          <dd>{s.n}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------- overview ---------- */

export function OverviewView() {
  const todo = [
    { tone: "go", t: "Harbor Family Dentistry replied", d: "Interested · wants a call Thursday" },
    { tone: "sig", t: "New signal at BrightSmile Dental", d: "Opened a second location · 94% fit" },
    { tone: "warn", t: "3 drafts need your review", d: "Low confidence on the opening line" },
  ];
  return (
    <div className="pv">
      <Head title="Good morning, Sam" meta={`${campaign.name} · updated 4 min ago`} />
      <Stats />
      <div className="pv-ov">
        <div>
          <p className="rs-k">Needs you today</p>
          <ul className="pv-todo">
            {todo.map((x) => (
              <li key={x.t}>
                <i className={`pv-dot pv-dot--${x.tone}`} aria-hidden="true" />
                <span>
                  <strong>{x.t}</strong>
                  <small>{x.d}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="rs-k">This week</p>
          <MiniBars />
        </div>
      </div>
    </div>
  );
}

function MiniBars() {
  const days = [
    ["Mon", 30, 8],
    ["Tue", 64, 22],
    ["Wed", 52, 18],
    ["Thu", 80, 31],
    ["Fri", 44, 12],
  ] as const;
  return (
    <div className="pv-bars" aria-label="Emails sent and replies per day">
      {days.map(([d, sent, rep]) => (
        <div key={d}>
          <span className="pv-bars__col">
            <i style={{ height: `${sent}%` }} />
            <b style={{ height: `${rep}%` }} />
          </span>
          <small>{d}</small>
        </div>
      ))}
      <p className="pv-legend">
        <i /> Sent <b /> Replies
      </p>
    </div>
  );
}

/* ---------- prospects ---------- */

export function ProspectsView({ selected, onSelect }: { selected?: string; onSelect?: (id: string) => void }) {
  return (
    <div className="pv">
      <Head title="Prospects" meta="247 analyzed · sorted by fit" action={<span className="pv-chip">Fit above 75</span>} />
      <ul className="pv-table" role="list">
        {prospects.map((p) => {
          const inner = (
            <>
              <Fit value={p.fit} size={32} />
              <span className="pv-table__name">
                <strong>{p.name}</strong>
                <small>{p.city}</small>
              </span>
              <span className="pv-table__sig">
                <SignalIcon kind={p.kind} size={14} /> {p.signal}
              </span>
              <span className="pv-table__age">{p.age}</span>
            </>
          );
          const cls = `pv-table__row${selected === p.id ? " is-on" : ""}${p.fit < 60 ? " is-dim" : ""}`;
          return (
            <li key={p.id}>
              {onSelect ? (
                <button type="button" className={cls} onClick={() => onSelect(p.id)}>
                  {inner}
                </button>
              ) : (
                <div className={cls} data-cursor={`row-${p.id}`}>
                  {inner}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ---------- company intelligence ---------- */

const timeline: { kind: SignalKind; t: string; d: string; age: string; key?: boolean }[] = [
  { kind: "location", t: "Opened a second location", d: "Round Rock, TX · Google Business Profile", age: "18 days ago", key: true },
  { kind: "hiring", t: "Hiring a front-desk coordinator", d: "For the new site · posted on Indeed", age: "6 days ago" },
  { kind: "tech", t: "Two separate booking links", d: "One per location on their website", age: "Found today" },
  { kind: "growth", t: "Review volume up 40%", d: "Last 90 days, both locations", age: "This quarter" },
];

export function IntelligenceView({ prospectId = "brightsmile" }: { prospectId?: string }) {
  const p = prospects.find((x) => x.id === prospectId) ?? prospects[0];
  const own = p.id === "brightsmile";
  return (
    <div className="pv">
      <Head
        title={p.name}
        meta={`${p.city} · ${own ? "2 locations · 14 staff" : "company research"}`}
        action={
          <span className="pv-fitbox">
            <Fit value={p.fit} size={44} />
            <small>ICP fit</small>
          </span>
        }
      />
      <div className="pv-intel">
        <div>
          <p className="rs-k">What’s happening inside the company</p>
          <ol className="pv-tl">
            {(own ? timeline : [{ kind: p.kind, t: p.signal, d: "Detected from public sources", age: p.age, key: true }]).map((x) => (
              <li key={x.t} className={x.key ? "is-key" : undefined}>
                <span className={`rs-sig-ic rs-sig-ic--${x.kind}`}>
                  <SignalIcon kind={x.kind} />
                </span>
                <span>
                  <strong>{x.t}</strong>
                  <small>{x.d}</small>
                </span>
                <time>{x.age}</time>
              </li>
            ))}
          </ol>
        </div>
        <aside className="pv-angle">
          <p className="rs-k">Recommended angle</p>
          <p className="pv-serif">Patient reactivation + centralized appointment follow-up.</p>
          <p className="rs-k">Why now</p>
          <p>Recall and follow-up usually split across locations in the first 90 days.</p>
        </aside>
      </div>
    </div>
  );
}

/* ---------- signal feed (across all prospects) ---------- */

const filters: { kind: SignalKind; label: string; n: number }[] = [
  { kind: "location", label: "New location", n: 18 },
  { kind: "hiring", label: "Hiring", n: 41 },
  { kind: "leadership", label: "Leadership", n: 12 },
  { kind: "funding", label: "Funding", n: 5 },
  { kind: "tech", label: "Technology", n: 23 },
  { kind: "launch", label: "Launches", n: 9 },
];

const feed: { kind: SignalKind; company: string; signal: string; age: string; strength: 1 | 2 | 3 }[] = [
  { kind: "location", company: "BrightSmile Dental", signal: "Opened a second location in Round Rock", age: "18d", strength: 3 },
  { kind: "hiring", company: "Harbor Family Dentistry", signal: "Hiring a practice manager to “unify scheduling”", age: "6d", strength: 3 },
  { kind: "leadership", company: "Northgate Dental Partners", signal: "New COO from a 40-site dental group", age: "22d", strength: 2 },
  { kind: "funding", company: "Smile District", signal: "Raised $4M to add locations", age: "45d", strength: 2 },
  { kind: "launch", company: "Crestline Dental Group", signal: "Launched a membership plan", age: "52d", strength: 1 },
];

export function SignalFeedView() {
  return (
    <div className="pv">
      <Head title="Signals" meta="131 across 247 prospects · last 60 days" />
      <div className="rs-filters" role="list" aria-label="Signal types">
        {filters.map((f, i) => (
          <span role="listitem" key={f.label} className={`rs-filter${i < 2 ? " is-on" : ""}`}>
            <SignalIcon kind={f.kind} size={14} />
            {f.label}
            <b>{f.n}</b>
          </span>
        ))}
      </div>
      <ul className="pv-feed">
        {feed.map((r) => (
          <li key={r.company}>
            <span className={`rs-sig-ic rs-sig-ic--${r.kind}`}>
              <SignalIcon kind={r.kind} />
            </span>
            <span className="pv-feed__main">
              <strong>{r.company}</strong>
              <span>{r.signal}</span>
            </span>
            <span className="rs-strength" aria-label={`Relevance ${r.strength} of 3`}>
              {[1, 2, 3].map((n) => (
                <i key={n} className={n <= r.strength ? "on" : undefined} />
              ))}
            </span>
            <span className="pv-feed__age">{r.age}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- qualify ---------- */

const criteria = [
  { k: "Company size", v: "14 staff, 2 locations", ok: "Match" },
  { k: "Industry", v: "General & cosmetic dentistry", ok: "Match" },
  { k: "Location", v: "Austin, TX · Sun Belt", ok: "Match" },
  { k: "Buying signal", v: "New location, 18 days ago", ok: "Strong" },
];

export function QualifyView() {
  return (
    <div className="pv">
      <Head title="ICP evaluation" meta="Profile: Multi-location dental" />
      <div className="rs-score">
        <Fit value={94} size={64} />
        <div>
          <h3>BrightSmile Dental</h3>
          <p>4 of 4 criteria matched · strong buying signal</p>
        </div>
      </div>
      <table className="rs-crit">
        <caption className="sr-only">ICP criteria for BrightSmile Dental</caption>
        <tbody>
          {criteria.map((c) => (
            <tr key={c.k}>
              <th scope="row">{c.k}</th>
              <td>{c.v}</td>
              <td>
                <span className="rs-ok">{c.ok}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="rs-hyp">
        <p className="rs-k">Potential pain</p>
        <p>Two front desks, one patient list. Recall and follow-up start living in two places.</p>
      </div>
      <div className="rs-action">
        <div>
          <p className="rs-k">Recommended action</p>
          <p>Contact the practice owner this week</p>
        </div>
        <span className="rs-gen">Add to campaign</span>
      </div>
    </div>
  );
}

/* ---------- personalize: research ↔ sentence ---------- */

const facts: { kind: SignalKind; title: string; detail: string }[] = [
  { kind: "location", title: "Opened a Round Rock office", detail: "18 days ago" },
  { kind: "tech", title: "Two separate booking links", detail: "Recall runs twice" },
  { kind: "hiring", title: "Hiring a front-desk coordinator", detail: "Posted 6 days ago" },
];

function Mark({ n, active, children }: { n: number; active: number | null; children: React.ReactNode }) {
  return (
    <mark className={`rs-mark${active === n ? " is-hot" : ""}${active !== null && active !== n ? " is-cool" : ""}`}>
      {children}
      <sup aria-hidden="true">{n + 1}</sup>
    </mark>
  );
}

export function PersonalizeView() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className="pv pv-pers">
      <div className="pv-pers__why">
        <p className="rs-pane-title">Why this prospect?</p>
        <ul onMouseLeave={() => setActive(null)}>
          {facts.map((f, i) => (
            <li key={f.title}>
              <button
                type="button"
                className={`rs-fact${active === i ? " is-hot" : ""}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                aria-label={`${f.title}. Used in sentence ${i + 1} of the email.`}
              >
                <span className="rs-fact__n" aria-hidden="true">
                  {i + 1}
                </span>
                <span>
                  <strong>{f.title}</strong>
                  <small>{f.detail}</small>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="pv-pers__mail">
        <p className="rs-pane-title">Recommended outreach</p>
        <div className="rs-mail">
          <p className="rs-mail__subj">
            <span>Subject</span> {email.subject}
          </p>
          <div className="rs-mail__body">
            <p>
              <Mark n={0} active={active}>
                Congratulations on opening the Round Rock office last month.
              </Mark>{" "}
              The hard part usually isn’t the new chairs. It’s that{" "}
              <Mark n={1} active={active}>
                recall and follow-ups start living in two places
              </Mark>
              .
            </p>
            <p>
              <Mark n={2} active={active}>
                You’re also hiring a coordinator for the new site
              </Mark>
              , so the team is likely feeling it already. Worth 15 minutes?
            </p>
          </div>
        </div>
        <p className="rs-src pv-hint">Hover a reason to see where it went.</p>
      </div>
    </div>
  );
}

/* ---------- email composer ---------- */

export function EmailView({ typed, onAdd }: { typed?: number; onAdd?: boolean }) {
  const body = typed === undefined ? email.body : email.body.slice(0, typed);
  const done = typed === undefined || typed >= email.body.length;
  return (
    <div className="pv pv-email">
      <Head title="New outreach" meta="Drafted from BrightSmile Dental’s research" action={<span className="pv-chip pv-chip--go">Signal-led</span>} />
      <div className="pv-email__fields">
        <p>
          <span>To</span> {email.to} <small>priya@brightsmile.example</small>
        </p>
        <p>
          <span>Subject</span> {email.subject}
        </p>
      </div>
      <p className="pv-email__body">
        {body}
        {!done && <i className="pv-caret" aria-hidden="true" />}
      </p>
      <div className="pv-email__ctx">
        <span className="pv-ctx">
          <SignalIcon kind="location" size={13} /> Round Rock opening
        </span>
        <span className="pv-ctx">
          <SignalIcon kind="tech" size={13} /> Two booking links
        </span>
      </div>
      <div className="pv-email__foot">
        <span className="rs-src">Sends Tue 8:00am, her time</span>
        <span className={`rs-gen${done ? "" : " is-wait"}`} data-cursor={onAdd ? "add-campaign" : undefined}>
          Add to campaign
        </span>
      </div>
    </div>
  );
}

/* ---------- campaign builder ---------- */

const strategies = [
  { name: "Lead with the signal", note: "Open on what changed at their business", on: true },
  { name: "Lead with the pain", note: "Open on the problem the signal causes" },
  { name: "Lead with a peer", note: "Open on a similar practice you’ve helped" },
];

const queue: { id: string; name: string; fit: number; status: "Scheduled" | "Draft ready" | "Needs review" | "Sent" }[] = [
  { id: "brightsmile", name: "BrightSmile Dental", fit: 94, status: "Scheduled" },
  { id: "harbor", name: "Harbor Family Dentistry", fit: 88, status: "Sent" },
  { id: "northgate", name: "Northgate Dental Partners", fit: 84, status: "Draft ready" },
  { id: "lakeview", name: "Lakeview Orthodontics", fit: 81, status: "Needs review" },
];

export function CampaignView({ highlight }: { highlight?: string }) {
  return (
    <div className="pv">
      <Head title={campaign.name} meta="64 high-fit prospects · 3-step sequence" action={<span className="pv-chip pv-chip--go">Active</span>} />
      <div className="pv-camp">
        <div>
          <p className="rs-k">Personalization strategy</p>
          <ul className="rs-radio">
            {strategies.map((s) => (
              <li key={s.name} className={s.on ? "is-on" : undefined}>
                <i aria-hidden="true" />
                <span>
                  {s.name}
                  <small>{s.note}</small>
                </span>
              </li>
            ))}
          </ul>
          <p className="rs-k pv-gap">Send schedule</p>
          <p>Tue–Thu, 8–10am in each prospect’s time zone</p>
        </div>
        <div>
          <p className="rs-k">Prospects</p>
          <ul className="pv-queue">
            {queue.map((q) => (
              <li key={q.id} className={highlight === q.id ? "is-new" : undefined}>
                <Fit value={q.fit} size={28} />
                <span>{q.name}</span>
                <span className={`rs-pill rs-pill--${q.status.toLowerCase().replace(" ", "-")}`}>{q.status}</span>
              </li>
            ))}
          </ul>
          <p className="rs-src">+ 60 more</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- sequence logic ---------- */

const steps = [
  { day: "Day 1", t: "Signal-led intro", d: "Opens on the Round Rock location", state: "done" },
  { day: "Day 2", t: "Opened twice", d: "No reply yet", state: "done" },
  { day: "Day 5", t: "Check for new context", d: "Found: Round Rock added Saturday hours", state: "done" },
  { day: "Day 6", t: "Relevant follow-up", d: "“Saw Round Rock added Saturday hours…”", state: "now" },
  { day: "Day 9", t: "Short close", d: "Only if still no reply", state: "next" },
];

export function SequenceView() {
  return (
    <div className="pv">
      <Head title="Sequence · BrightSmile Dental" meta="Each step waits for what actually happened" />
      <ol className="pv-seq">
        {steps.map((s) => (
          <li key={s.day} className={`is-${s.state}`}>
            <i aria-hidden="true" />
            <span className="pv-seq__day">{s.day}</span>
            <span>
              <strong>{s.t}</strong>
              <small>{s.d}</small>
            </span>
          </li>
        ))}
      </ol>
      <p className="pv-strike">
        <s>Just following up on my last email.</s> <span>Never sent.</span>
      </p>
    </div>
  );
}

/* ---------- replies ---------- */

const cats = [
  { name: "Interested", n: 12, tone: "go" },
  { name: "Needs follow-up", n: 9, tone: "warn" },
  { name: "Not now", n: 14, tone: "wait" },
  { name: "Not interested", n: 21, tone: "mute" },
  { name: "Out of office", n: 6, tone: "mute" },
  { name: "Unsubscribe", n: 3, tone: "mute" },
];

export function RepliesView() {
  const [cat, setCat] = useState("Interested");
  return (
    <div className="pv pv-inbox">
      <ul className="rs-cats" aria-label="Reply categories">
        {cats.map((c) => (
          <li key={c.name}>
            <button type="button" className={cat === c.name ? "is-on" : undefined} aria-pressed={cat === c.name} onClick={() => setCat(c.name)}>
              <i className={`rs-tone rs-tone--${c.tone}`} aria-hidden="true" />
              {c.name}
              <b>{c.n}</b>
            </button>
          </li>
        ))}
      </ul>
      {cat === "Interested" ? (
        <article className="rs-thread" aria-label="Reply from Dr. Priya Raman">
          <header>
            <img className="rs-avatar" src="/img/face-priya.jpg" alt="" width={36} height={36} />
            <div>
              <strong>Dr. Priya Raman</strong>
              <span>BrightSmile Dental</span>
            </div>
            <time>9:42am</time>
          </header>
          <div className="rs-thread__body">
            <p>Hi Sam, this is timely. We’re running two recall lists and the front desks keep double-booking hygiene.</p>
            <p>Could you do Thursday afternoon? I’d like Dana, our office manager, to join.</p>
          </div>
          <div className="pv-read">
            <span className="pv-chip pv-chip--go">Interested · meeting request</span>
            <span>Next: offer two Thursday slots, invite Dana</span>
            <span className="rs-gen">Draft reply</span>
          </div>
        </article>
      ) : (
        <div className="pv-empty">
          <p>
            <strong>{cats.find((c) => c.name === cat)?.n} replies filed under “{cat}”.</strong>
          </p>
          <p>Reason handles these for you: snoozes “Not now” until the date they gave, and removes unsubscribes everywhere.</p>
        </div>
      )}
    </div>
  );
}

const queueReplies = [
  { who: "Dr. Priya Raman", co: "BrightSmile Dental", line: "This is timely, could you do Thursday?", intent: "Interested", tone: "go", conf: 97 },
  { who: "Marcus Lee", co: "Harbor Family Dentistry", line: "Send me pricing and I’ll share with our COO.", intent: "Needs follow-up", tone: "warn", conf: 91 },
  { who: "Elena Ruiz", co: "Lakeview Orthodontics", line: "Not this quarter. Try us again in March.", intent: "Not now · snoozed to Mar 3", tone: "wait", conf: 94 },
  { who: "Auto-reply", co: "Crestline Dental Group", line: "I’m out of the office until Monday.", intent: "Out of office · retry Tue", tone: "mute", conf: 99 },
];

export function ReplyQueueView() {
  return (
    <div className="pv">
      <Head title="Replies, sorted by intent" meta="65 replies · 12 need you today" />
      <ul className="pv-rq">
        {queueReplies.map((r) => (
          <li key={r.who}>
            <span className="pv-rq__who">
              <strong>{r.who}</strong>
              <small>{r.co}</small>
            </span>
            <span className="pv-rq__line">“{r.line}”</span>
            <span className="pv-rq__intent">
              <i className={`rs-tone rs-tone--${r.tone}`} aria-hidden="true" /> {r.intent}
              <small>{r.conf}% sure</small>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- analytics ---------- */

export function AnalyticsView({ countUp }: { countUp?: boolean }) {
  const max = funnel[0].n;
  return (
    <div className="pv">
      <Head title="Campaign performance" meta={`${campaign.name} · sample campaign`} />
      <ol className="pv-funnel">
        {funnel.map((f, i) => (
          <li key={f.l} className={i === funnel.length - 1 ? "is-last" : undefined}>
            <span className="pv-funnel__n">{countUp ? <CountUp to={f.n} /> : f.n}</span>
            <span className="pv-funnel__l">
              {f.l}
              {f.rate && <small>{f.rate}</small>}
            </span>
            <span className="pv-funnel__bar" aria-hidden="true">
              <i style={{ width: `${Math.max(4, (f.n / max) * 100)}%` }} />
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
