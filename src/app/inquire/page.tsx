import type { Metadata } from "next";
import { BRAND } from "@/config";
import { MotionProvider } from "@/components/demeure/motion";
import { Nav, Footer } from "@/components/demeure/sections";
import { InquireFlow } from "@/components/demeure/inquire-flow";

export const metadata: Metadata = {
  title: `Start a Project — ${BRAND.mark}`,
  description:
    "Initiate Stage 01 of Demeure's six-step interior architecture workflow — share your space, timeline, and material palette.",
};

export default async function InquirePage({
  searchParams,
}: {
  searchParams: Promise<{ reference?: string }>;
}) {
  const { reference } = await searchParams;

  return (
    <MotionProvider>
      <Nav />
      <main className="relative overflow-x-clip">
        <InquireFlow initialReference={reference ?? ""} />
      </main>
      <Footer />
    </MotionProvider>
  );
}
