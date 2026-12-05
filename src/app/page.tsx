import { Hero } from "@/components/outbound/Hero";
import { Problem } from "@/components/outbound/Problem";
import { Workspace } from "@/components/outbound/product/Workspace";
import { ProductTour } from "@/components/outbound/product/ProductTour";
import { Channels } from "@/components/outbound/product/Channels";
import { Security } from "@/components/outbound/Security";
import { Results } from "@/components/outbound/Results";
import { Stories } from "@/components/outbound/Stories";
import { Integrations } from "@/components/outbound/Integrations";
import { FinalScene } from "@/components/outbound/product/FinalScene";

/** A product tour disguised as a website: input → intelligence → decision → action → result. */
export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Workspace />
      <ProductTour />
      <Channels />
      <Security />
      <Results />
      <Stories />
      <Integrations />
      <FinalScene />
    </>
  );
}
