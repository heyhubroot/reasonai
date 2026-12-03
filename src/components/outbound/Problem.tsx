import { SectionHead } from "./ui";

/** A real sequence (list → conversations), so it is an ordered list that narrows as it goes. */
const steps = [
  { n: "1,000", label: "prospects", note: "Names, titles, company size. Where most outbound starts and stops.", w: 100 },
  { n: "1,000", label: "companies researched", note: "Websites, hiring pages, reviews, news, tech stack.", w: 86 },
  { n: "312", label: "with a recent signal", note: "Something changed that your offer is relevant to.", w: 62 },
  { n: "64", label: "qualified opportunities", note: "Match your ideal customer and have a reason to talk now.", w: 38 },
  { n: "12", label: "relevant conversations", note: "Replies from people who were glad you wrote.", w: 18 },
];

export function Problem() {
  return (
    <section className="rs-sec rs-problem" id="how" aria-labelledby="rs-problem-title">
      <div className="rs-wrap rs-split">
        <div className="rs-problem__copy">
          <SectionHead title="Your prospect list isn’t the problem. Knowing what to do with it is." id="rs-problem-title">
            A spreadsheet can tell you who your prospects are. It can’t tell you who is worth your time, what changed inside their business, or why they might
            care about what you sell.
          </SectionHead>
        </div>

        <ol className="rs-ladder" data-reveal>
          {steps.map((s, i) => (
            <li key={s.label} style={{ ["--w" as string]: `${s.w}%`, ["--i" as string]: i }}>
              <div className="rs-ladder__bar" aria-hidden="true" />
              <p className="rs-ladder__n">
                {s.n} <span>{s.label}</span>
              </p>
              <p className="rs-ladder__note">{s.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
