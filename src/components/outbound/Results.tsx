import { GradientStage, SectionHead } from "./ui";
import { AnalyticsView } from "./product/views";

export function Results() {
  return (
    <section className="rs-sec" aria-labelledby="rs-results-title">
      <div className="rs-wrap">
        <SectionHead title="Better signals. Better conversations." align="center" id="rs-results-title">
          One sample campaign, followed from the list you already had to seven sales conversations.
        </SectionHead>
      </div>
      <div className="rs-wrap rs-wrap--wide">
        <GradientStage tone="tide" className="res__stage">
          <div className="pv-frame res__frame">
            <AnalyticsView countUp />
          </div>
          <p className="res__foot">Sample campaign shown throughout this page. Illustrative, not customer results.</p>
        </GradientStage>
      </div>
    </section>
  );
}
