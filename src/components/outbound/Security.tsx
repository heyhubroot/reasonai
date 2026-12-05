"use client";

import { useEffect, useState } from "react";
import { useDemoClock } from "./product/useDemoClock";

/** Team photos are generated; `null` = the system itself. */
const team: Record<string, string | null> = { Sam: "leo", Dana: "mei", Alex: "ravi", Mia: "amara", System: null };

const events = [
  { who: "Dana", what: "approved the “Dental Practice Expansion” sequence" },
  { who: "Sam", what: "exported 64 high-fit prospects" },
  { who: "Alex", what: "signed in with SSO" },
  { who: "System", what: "rotated encryption keys" },
  { who: "Mia", what: "gave Alex access to “New COO Outreach”" },
  { who: "Sam", what: "removed Jordan from the workspace" },
  { who: "Dana", what: "turned on 2FA for everyone" },
  { who: "Mia", what: "downloaded the replies report" },
];
const ages = ["now", "3m", "9m", "18m", "41m"];

const roles = ["Owner", "Admin", "Member", "Viewer"] as const;
/** true = allowed, false = not, string = allowed within that scope */
const perms: { what: string; by: (string | boolean)[] }[] = [
  { what: "Prospects and research", by: [true, true, "Assigned campaigns", "Read only"] },
  { what: "Send campaigns", by: [true, true, "Assigned campaigns", false] },
  { what: "Team and workspace settings", by: [true, true, false, false] },
  { what: "Export workspace data", by: [true, true, false, false] },
  { what: "Delete the workspace", by: [true, false, false, false] },
];
const access = [
  { who: "Sam", to: ["Dental Practice Expansion", "New COO Outreach"] },
  { who: "Mia", to: ["Booking Software Switch"] },
  { who: "Alex", to: ["Hiring Signal"] },
];

function Face({ who }: { who: string }) {
  const f = team[who];
  return f ? (
    <img className="sb__face" src={`/img/story-${f}.jpg`} alt="" width={24} height={24} />
  ) : (
    <span className="sb__face sb__face--sys" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="13" height="13">
        <path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

const Yes = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-label="Allowed" role="img">
    <path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="#3ee0a1" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const No = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-label="Not allowed" role="img">
    <path d="M7 7l10 10M17 7 7 17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/** The dark beat: security shown as working product pieces rather than a list of claims. */
export function Security() {
  const { ref, wait, reduce } = useDemoClock<HTMLElement>();
  const [head, setHead] = useState(0);
  const [role, setRole] = useState(2);

  useEffect(() => {
    if (reduce) return;
    const alive = { on: true };
    (async () => {
      await wait(2600, alive);
      if (alive.on) setHead((h) => h + 1);
    })();
    return () => {
      alive.on = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [head, reduce]);

  return (
    <section className="sec" id="security" ref={ref} aria-labelledby="rs-sec-title">
      <div className="rs-wrap">
        <p className="sec__eyebrow">Security</p>
        <h2 className="rs-h2" id="rs-sec-title">
          Your data stays yours.
        </h2>
        <p className="rs-lede">Prospect data, campaign information and business intelligence should never become someone else’s dataset.</p>

        <div className="sb">
          <article className="sb__card sb__audit">
            <div className="sb__vis">
              <p className="sb__live">
                <i aria-hidden="true" /> Recording
              </p>
              <ul className="sb__log">
                {ages.map((age, k) => {
                  const id = head - k;
                  const e = events[((id % events.length) + events.length) % events.length];
                  return (
                    <li key={id} className={k === 0 && head > 0 ? "is-new" : undefined}>
                      <Face who={e.who} />
                      <span>
                        <strong>{e.who}</strong> {e.what}
                      </span>
                      <time>{age}</time>
                    </li>
                  );
                })}
              </ul>
            </div>
            <h3>An audit log of everything that matters</h3>
            <p>Exports, sign-ins, access changes and sends are recorded with who did what, and when.</p>
          </article>

          <article className="sb__card sb__roles">
            <div className="sb__seg" role="tablist" aria-label="Role">
              {roles.map((r, i) => (
                <button key={r} type="button" role="tab" aria-selected={role === i} className={role === i ? "is-on" : undefined} onClick={() => setRole(i)}>
                  {r}
                </button>
              ))}
            </div>
            <ul className="sb__perms" aria-live="polite">
              {perms.map((p) => {
                const v = p.by[role];
                return (
                  <li key={p.what}>
                    <span>{p.what}</span>
                    <span key={`${p.what}-${role}`} className="sb__val">
                      {v === true ? <Yes /> : v === false ? <No /> : v}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="sb__k">Per-campaign access</p>
            <ul className="sb__access">
              {access.map((a) => (
                <li key={a.who}>
                  <span className="sb__who">
                    <Face who={a.who} /> {a.who}
                  </span>
                  <span className="sb__chips">
                    {a.to.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
            <h3>Access that fits your team</h3>
            <p>Owners, admins and members, plus access granted campaign by campaign. Pick a role to see what it can do.</p>
          </article>

          <article className="sb__card">
            <div className="sb__vis sb__iso" aria-hidden="true">
              <span className="sb__ws">
                <b>N</b> Northpoint Growth
                <i />
                <i />
              </span>
              <span className="sb__wall">
                <svg viewBox="0 0 24 24" width="14" height="14">
                  <path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="sb__ws">
                <b>A</b> Another team
                <i />
                <i />
              </span>
            </div>
            <h3>Every workspace in its own space</h3>
            <p>Your prospects, research and replies never mix with another team’s.</p>
          </article>

          <article className="sb__card">
            <div className="sb__vis" aria-hidden="true">
              <div className="sb__toggle">
                <span>Use my data to train models</span>
                <i />
                <em>Locked off</em>
              </div>
            </div>
            <h3>No training on your data</h3>
            <p>Your research and replies stay out of every model, ours included.</p>
          </article>

          <article className="sb__card">
            <div className="sb__vis" aria-hidden="true">
              <div className="sb__cipher">
                <span className="sb__plain">BrightSmile Dental · Austin, TX</span>
                <span className="sb__enc">c29f 8e1a 77d0 e41a 9b3c</span>
              </div>
              <span className="sb__badge">AES-256 at rest · TLS 1.3</span>
            </div>
            <h3>Encrypted, always</h3>
            <p>Everything is encrypted at rest and in transit, and keys rotate on a schedule.</p>
          </article>

          <article className="sb__card">
            <div className="sb__vis sb__sso" aria-hidden="true">
              <span className="sb__btn">Continue with SSO</span>
              <span className="sb__code">
                {Array.from({ length: 6 }, (_, i) => (
                  <i key={i} style={{ ["--i" as string]: i }} />
                ))}
              </span>
            </div>
            <h3>SSO and 2FA, enforced</h3>
            <p>Sign in through your identity provider. Two-factor is on for everyone.</p>
          </article>

          <article className="sb__card">
            <div className="sb__vis sb__export" aria-hidden="true">
              <span className="sb__file">
                workspace-export.zip <em>Ready</em>
              </span>
              <span className="sb__file">
                Deletes in 30 days <b>Cancel</b>
              </span>
            </div>
            <h3>Your data, portable</h3>
            <p>Export everything at any time, or delete it with 30 days to change your mind.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
