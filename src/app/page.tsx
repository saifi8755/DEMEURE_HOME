import { MotionProvider } from "@/components/demeure/motion";
import { Preloader } from "@/components/demeure/preloader";
import { Hero } from "@/components/demeure/hero";
import {
  Nav,
  Manifesto,
  Approach,
  Work,
  Materials,
  Workflow,
  Stats,
  Close,
  Footer,
} from "@/components/demeure/sections";

export default function DemeurePage() {
  return (
    <MotionProvider>
      <Preloader />
      <Nav />
      <main className="relative overflow-x-clip">
        <Hero />
        <Manifesto />
        <Approach />
        <Work />
        <Materials />
        <Workflow />
        <Stats />
        <Close />
      </main>
      <Footer />
    </MotionProvider>
  );
}
