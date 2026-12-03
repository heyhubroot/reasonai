import { BrandIcon, Logo, SectionHead } from "./ui";

/** Shown as a flow (where data comes from → where it goes), not a logo wall. */
const sources = [
  { id: "googlesheets", name: "Google Sheets", does: "Import any prospect list" },
  { id: "airtable", name: "Airtable", does: "Sync bases both ways" },
  { id: "hubspot", name: "HubSpot", does: "Pull contacts, push fit scores" },
  { id: "salesforce", name: "Salesforce", does: "Leads in, activity out" },
];

const outputs = [
  { id: "gmail", name: "Gmail", does: "Send from your own inbox" },
  { id: "slack", name: "Slack", does: "Alert on interested replies" },
  { id: "n8n", name: "n8n", does: "Trigger your own workflows" },
  { id: "zapier", name: "Zapier", does: "Connect everything else" },
];

function Tool({ t }: { t: (typeof sources)[number] }) {
  return (
    <li className="rs-tool">
      <span className="rs-tool__ic">
        <BrandIcon id={t.id} />
      </span>
      <span>
        <strong>{t.name}</strong>
        <small>{t.does}</small>
      </span>
    </li>
  );
}

export function Integrations() {
  return (
    <section className="rs-sec rs-integ" id="integrations" aria-labelledby="rs-integ-title">
      <div className="rs-wrap">
        <SectionHead title="Works with the tools you already use." align="center" id="rs-integ-title">
          Keep your existing workflow. Bring your prospect data, CRM, email and automation stack with you.
        </SectionHead>

        <div className="rs-flow" data-reveal>
          <div className="rs-flow__col">
            <p className="rs-k">Bring your prospects</p>
            <ul>
              {sources.map((t) => (
                <Tool key={t.id} t={t} />
              ))}
            </ul>
          </div>

          <div className="rs-flow__core" aria-hidden="true">
            <span className="rs-flow__line" />
            <span className="rs-flow__hub">
              <Logo />
              <small>Research · Score · Write</small>
            </span>
            <span className="rs-flow__line" />
          </div>

          <div className="rs-flow__col">
            <p className="rs-k">Act on what you learn</p>
            <ul>
              {outputs.map((t) => (
                <Tool key={t.id} t={t} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
