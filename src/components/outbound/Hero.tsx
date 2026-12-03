import { Button, GradientStage } from "./ui";
import { HeroDemo } from "./product/HeroDemo";

export function Hero() {
  return (
    <section className="rs-hero" aria-labelledby="rs-hero-title">
      <div className="rs-wrap rs-hero__copy">
        <p className="rs-eyebrow">
          <span className="rs-eyebrow__dot" aria-hidden="true" />
          AI outbound intelligence
        </p>
        <h1 className="rs-h1" id="rs-hero-title">
          Stop guessing who to email.
        </h1>
        <p className="rs-hero__sub">
          Find the prospects worth pursuing, understand why they’re a fit, and turn that intelligence into relevant outreach, all from one place.
        </p>
        <div className="rs-actions">
          <Button href="#start" size="lg">
            Start building your campaign
          </Button>
          <Button href="#product" variant="secondary" size="lg">
            See how it works
          </Button>
        </div>
      </div>

      <div className="rs-wrap rs-wrap--wide">
        <GradientStage tone="dawn" className="rs-hero__stage">
          <HeroDemo />
        </GradientStage>
      </div>
    </section>
  );
}
