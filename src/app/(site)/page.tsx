import { MkAgents } from "@/components/mk/agents";
import { MkBento } from "@/components/mk/bento";
import { Cta } from "@/components/mk/cta";
import { MkHero } from "@/components/mk/hero";
import { MkPlans } from "@/components/mk/plans";
import { MkQuestions } from "@/components/mk/questions";
import { MkStage } from "@/components/mk/stage";
import { MkStories } from "@/components/mk/stories";
import { Surface } from "@/components/mk/surface";
import { MkTrio } from "@/components/mk/trio";

export default function HomePage() {
  return (
    <div className="mk">
      <MkHero />
      <Surface />
      <MkTrio />
      <MkStage />
      <MkBento />
      <MkAgents />
      <MkStories />
      <MkPlans />
      <MkQuestions />
      <Cta />
    </div>
  );
}
