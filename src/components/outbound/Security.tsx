const checks = [
  { t: "Data encrypted", d: "AES-256 at rest, TLS 1.3 in transit" },
  { t: "Access controlled", d: "SSO, roles per workspace, 2FA enforced" },
  { t: "Workspace isolated", d: "Your prospects never mix with another team’s" },
  { t: "No training on your data", d: "Your research and replies stay out of any model" },
];

const log = [
  { who: "Sam", what: "exported 64 high-fit prospects", when: "2 min ago" },
  { who: "Dana", what: "signed in with SSO", when: "18 min ago" },
  { who: "System", what: "rotated encryption keys", when: "2 h ago" },
  { who: "Alex", what: "access removed by Sam", when: "Yesterday" },
];

/** The one dark section: a contrast beat, and the product's own security screen as proof. */
export function Security() {
  return (
    <section className="sec" id="security" aria-labelledby="rs-sec-title">
      <div className="rs-wrap sec__grid">
        <div className="sec__copy">
          <h2 className="rs-h2" id="rs-sec-title">
            Your data stays yours.
          </h2>
          <p className="rs-lede">Prospect data, campaign information and business intelligence should never become someone else’s dataset.</p>
          <p className="sec__note">You can export or delete everything in your workspace at any time, and deletion is permanent within 30 days.</p>
        </div>

        <div className="sec__panel" data-reveal>
          <div className="sec__bar">
            <span>Workspace security</span>
            <span className="sec__ok">
              <i /> All checks passing
            </span>
          </div>
          <ul className="sec__checks">
            {checks.map((c, i) => (
              <li key={c.t} style={{ ["--i" as string]: i }}>
                <i className="sec__dot" aria-hidden="true" />
                <span>
                  <strong>{c.t}</strong>
                  <small>{c.d}</small>
                </span>
                <span className="sec__on">On</span>
              </li>
            ))}
          </ul>
          <div className="sec__log">
            <p className="sec__k">Access log</p>
            <ul>
              {log.map((l) => (
                <li key={l.what}>
                  <strong>{l.who}</strong> {l.what}
                  <time>{l.when}</time>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
