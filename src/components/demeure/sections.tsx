"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Frame } from "./frame";
import {
  BRAND,
  NAV,
  MANIFESTO,
  APPROACH,
  WORK,
  MATERIALS,
  WORKFLOW,
  STATS,
  CLOSE,
  type MaterialItem,
} from "@/config";
import { toggleSelectedMaterial, useSelectedMaterials } from "@/lib/brief-store";

gsap.registerPlugin(ScrollTrigger, SplitText);

/* ── Nav ─────────────────────────────────────────────────────────── */
export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 md:px-10">
          <Link href="/#top" className="font-demeure text-lg font-light tracking-[0.4em] text-plaster">
            {BRAND.mark}
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            {NAV.map(([label, id]) => (
              <Link
                key={id}
                href={`/#${id}`}
                className="text-[11px] uppercase tracking-[0.3em] text-plaster/80 transition-colors hover:text-plaster"
              >
                {label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-5">
            <Link
              href="/inquire"
              className="hidden text-[11px] uppercase tracking-[0.3em] text-plaster underline-offset-4 hover:underline sm:inline-block"
            >
              Start a project
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="text-[11px] uppercase tracking-[0.3em] text-plaster md:hidden"
            >
              Menu
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen architectural menu */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-espresso px-6 py-7 text-plaster md:hidden"
        >
          <div className="flex items-center justify-between">
            <Link
              href="/#top"
              onClick={() => setMenuOpen(false)}
              className="font-demeure text-lg font-light tracking-[0.4em] text-plaster"
            >
              {BRAND.mark}
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="text-[11px] uppercase tracking-[0.3em] text-clay-soft"
            >
              Close
            </button>
          </div>

          <div className="my-auto flex flex-col gap-5 py-8">
            <p className="text-[10px] uppercase tracking-[0.4em] text-stone">Index</p>
            {NAV.map(([label, id], idx) => (
              <Link
                key={id}
                href={`/#${id}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between border-b border-plaster/12 pb-3 font-demeure text-3xl font-light text-plaster"
              >
                <span>{label}</span>
                <span className="text-xs text-clay-soft">0{idx + 1}</span>
              </Link>
            ))}
            <Link
              href="/inquire"
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-flex items-center justify-between border border-clay/60 bg-clay/15 px-5 py-4 text-[11px] uppercase tracking-[0.35em] text-plaster"
            >
              <span>Start a project</span>
              <span aria-hidden>→</span>
            </Link>
          </div>

          <div className="flex items-center justify-between border-t border-plaster/12 pt-5 text-[10px] uppercase tracking-[0.28em] text-stone">
            <span>{BRAND.city}</span>
            <span>{BRAND.email}</span>
          </div>
        </div>
      )}
    </>
  );
}

/* ── Manifesto — words fill from stone to ink as they pass centre ── */
export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const split = new SplitText(bodyRef.current, { type: "words" });
      gsap.set(split.words, { color: "rgba(138,129,117,0.35)" });
      gsap.to(split.words, {
        color: "#1a1611",
        stagger: 0.4,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top 72%", end: "bottom 62%", scrub: true },
      });
      gsap.from("[data-mani-eyebrow]", {
        opacity: 0, y: 20, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="bg-plaster px-6 py-[22vh] md:px-10">
      <div className="mx-auto max-w-4xl">
        <p data-mani-eyebrow className="mb-10 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay">
          <span className="h-px w-10 bg-clay/50" /> {MANIFESTO.eyebrow}
        </p>
        <p ref={bodyRef} className="font-demeure text-[clamp(1.7rem,3.6vw,3rem)] font-light leading-[1.28]">
          {MANIFESTO.body}
        </p>
      </div>
    </section>
  );
}

/* ── Approach — a sticky title beside four numbered movements ─────── */
export function Approach() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
        gsap.from(step, {
          opacity: 0, y: 40, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: step, start: "top 82%" },
        });
        const rule = step.querySelector<HTMLElement>("[data-step-rule]");
        if (rule) {
          gsap.fromTo(rule, { scaleX: 0 }, {
            scaleX: 1, duration: 1.1, ease: "power2.inOut",
            scrollTrigger: { trigger: step, start: "top 82%" },
          });
        }
      });
      const t = gsap.utils.toArray<HTMLElement>("[data-approach-title] [data-line]");
      gsap.from(t, {
        yPercent: 120, duration: 0.9, stagger: 0.08, ease: "power4.out",
        scrollTrigger: { trigger: ref.current, start: "top 70%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="approach" className="bg-plaster-deep px-6 py-[16vh] md:px-10">
      <div className="mx-auto grid max-w-[1400px] gap-16 md:grid-cols-[0.85fr_1.15fr]">
        <div className="md:sticky md:top-[28vh] md:self-start">
          <p className="mb-7 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay">
            <span className="h-px w-10 bg-clay/50" /> {APPROACH.eyebrow}
          </p>
          <h2 data-approach-title className="font-demeure text-[clamp(2.2rem,5vw,4rem)] font-light leading-[1.04]">
            {APPROACH.title.map((l, i) => (
              <span key={i} className="block overflow-hidden">
                <span data-line className="inline-block">{l}</span>
              </span>
            ))}
          </h2>
        </div>
        <div className="flex flex-col">
          {APPROACH.steps.map((s) => (
            <div key={s.n} data-step className="border-t border-ink/12 py-9">
              <div className="flex items-baseline gap-6">
                <span className="font-demeure text-sm font-light text-clay">{s.n}</span>
                <div className="flex-1">
                  <h3 className="font-demeure text-2xl font-light md:text-3xl">{s.name}</h3>
                  <span data-step-rule className="mt-4 block h-px w-full origin-left bg-ink/15" />
                  <p className="mt-5 max-w-lg text-sm font-light leading-relaxed text-stone">{s.copy}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Work — animated media: clip reveal + a curtain wipe + constant
      in-frame parallax so the photographs never sit still ──────────── */
function WorkMedia({
  src,
  label,
  aspect,
  parallax = 12,
}: {
  src?: string;
  label?: string;
  aspect: string;
  parallax?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const img = wrap.querySelector<HTMLElement>("[data-pimg]")!;
    const curtain = wrap.querySelector<HTMLElement>("[data-curtain]")!;
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // the reveal: a clay curtain wipes up off the frame
      const tl = gsap.timeline({ scrollTrigger: { trigger: wrap, start: "top 86%" } });
      tl.fromTo(wrap, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "power3.inOut" })
        .fromTo(curtain, { yPercent: 0 }, { yPercent: -101, duration: 1.1, ease: "power3.inOut" }, 0)
        .fromTo(img, { scale: 1.28 }, { scale: 1.12, duration: 1.4, ease: "power3.out" }, 0.15);
      // constant life: the photo drifts vertically within its frame as
      // the card travels through the viewport
      if (!reduced) {
        gsap.fromTo(
          img,
          { yPercent: -parallax },
          {
            yPercent: parallax,
            ease: "none",
            scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      }
    }, wrap);
    return () => ctx.revert();
  }, [parallax]);

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${aspect}`}>
      {/* over-tall inner so it can parallax without exposing an edge */}
      <div data-pimg className="absolute -top-[12%] left-0 h-[124%] w-full will-change-transform">
        <Frame
          src={src}
          label={label}
          className="h-full w-full"
          imgClassName="transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
        />
      </div>
      {/* the wipe curtain */}
      <div data-curtain aria-hidden className="pointer-events-none absolute inset-0 z-10 bg-clay" />
      {/* hover tint */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-espresso/0 transition-colors duration-500 group-hover:bg-espresso/15" />
    </div>
  );
}

export function Work() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const t = gsap.utils.toArray<HTMLElement>("[data-work-title] [data-line]");
      gsap.from(t, {
        yPercent: 120, duration: 0.9, stagger: 0.08, ease: "power4.out",
        scrollTrigger: { trigger: ref.current, start: "top 72%" },
      });
      // captions rise as each grid card settles
      gsap.utils.toArray<HTMLElement>("[data-work-cap]").forEach((cap) => {
        gsap.from(cap, {
          opacity: 0, y: 18, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: cap, start: "top 92%" },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="work" className="bg-plaster px-6 py-[16vh] md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-6 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay">
              <span className="h-px w-10 bg-clay/50" /> {WORK.eyebrow}
            </p>
            <h2 data-work-title className="font-demeure text-[clamp(2.2rem,5vw,4rem)] font-light leading-[1.04]">
              {WORK.title.map((l, i) => (
                <span key={i} className="block overflow-hidden">
                  <span data-line className="inline-block">{l}</span>
                </span>
              ))}
            </h2>
          </div>
          <p className="max-w-xs text-xs font-light leading-relaxed text-stone">
            Select any residence to inspect its architectural dossier, material palette, and spatial sequence.
          </p>
        </div>

        {/* lead project */}
        <Link href={`/work/${WORK.lead.slug}`} className="group relative mb-6 block">
          <WorkMedia src={WORK.lead.img} label={WORK.lead.name} aspect="aspect-[16/9] w-full" parallax={9} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-2/3 bg-gradient-to-t from-espresso/85 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-20 flex flex-wrap items-end justify-between gap-4 p-7 md:p-9">
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-clay-soft">{WORK.lead.tag}</p>
              <h3 className="mt-2 font-demeure text-3xl font-light text-plaster md:text-4xl">{WORK.lead.name}</h3>
            </div>
            <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-plaster/70">
              {WORK.lead.place} · {WORK.lead.year} · {WORK.lead.area}
              <span className="inline-block translate-x-0 text-clay-soft transition-transform duration-500 group-hover:translate-x-2" aria-hidden>→</span>
            </p>
          </div>
        </Link>

        {/* grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {WORK.grid.map((p) => (
            <Link key={p.slug} href={`/work/${p.slug}`} className="group block">
              <WorkMedia src={p.img} label={p.name} aspect="aspect-[4/5] w-full" parallax={14} />
              <div data-work-cap className="mt-4 flex items-baseline justify-between">
                <h3 className="font-demeure text-xl font-light">
                  {p.name}
                  <span className="ml-2 inline-block text-clay opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100" aria-hidden>→</span>
                </h3>
                <span className="text-[10px] uppercase tracking-[0.25em] text-stone">{p.year}</span>
              </div>
              <p data-work-cap className="mt-1 text-[11px] uppercase tracking-[0.25em] text-stone">{p.place} · {p.area}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Materials — a pinned horizontal palette + interactive dossier ─── */
export function Materials() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeMaterial, setActiveMaterial] = useState<MaterialItem | null>(null);
  const selectedMaterials = useSelectedMaterials();

  useEffect(() => {
    const section = ref.current!;
    const track = trackRef.current!;
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;
      const scrollLen = () => Math.max(0, track.scrollWidth - window.innerWidth);
      gsap.to(track, {
        x: () => -scrollLen(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${scrollLen()}`,
          scrub: 0.6,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!activeMaterial) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveMaterial(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeMaterial]);

  return (
    <section ref={ref} id="materials" className="relative overflow-hidden bg-espresso text-plaster">
      <div ref={trackRef} className="flex h-screen items-center gap-6 px-6 will-change-transform md:gap-8 md:px-10">
        {/* intro panel */}
        <div className="flex h-full w-[86vw] shrink-0 flex-col justify-center md:w-[38vw]">
          <p className="mb-7 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay-soft">
            <span className="h-px w-10 bg-clay/50" /> {MATERIALS.eyebrow}
          </p>
          <h2 className="font-demeure text-[clamp(2.4rem,5vw,4.2rem)] font-light leading-[1.04]">
            {MATERIALS.title.map((l, i) => (
              <span key={i} className="block">{l}</span>
            ))}
          </h2>
          <p className="mt-7 max-w-xs text-sm font-light leading-relaxed text-plaster/60">
            Six surfaces, chosen to age well and read warm at every hour. Scroll to walk the palette, or click any material to inspect its specification.
          </p>
          {selectedMaterials.length > 0 && (
            <Link
              href="/inquire"
              className="mt-7 inline-flex w-fit items-center gap-3 border border-clay/60 bg-clay/15 px-5 py-3 text-[10px] uppercase tracking-[0.3em] text-plaster transition-colors hover:bg-clay hover:text-espresso"
            >
              <span>{selectedMaterials.length} selected for brief</span>
              <span aria-hidden>→</span>
            </Link>
          )}
        </div>
        {/* material panels */}
        {MATERIALS.items.map((m, i) => {
          const isSelected = selectedMaterials.includes(m.name);
          return (
            <figure
              key={m.slug}
              className="group relative h-[68vh] w-[74vw] shrink-0 overflow-hidden md:w-[30vw]"
            >
              <button
                type="button"
                onClick={() => setActiveMaterial(m)}
                aria-label={`Inspect ${m.name} specification`}
                className="relative block h-full w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-clay"
              >
                <Frame
                  src={m.img}
                  label={m.name}
                  tone={m.tone}
                  className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute right-5 top-5 flex items-center gap-2">
                  {isSelected && (
                    <span className="border border-clay bg-espresso/85 px-3 py-1 text-[9px] uppercase tracking-[0.28em] text-clay-soft">
                      In brief ✓
                    </span>
                  )}
                  <span className="border border-plaster/25 bg-espresso/55 px-3 py-1 text-[9px] uppercase tracking-[0.28em] text-plaster/80 transition-colors group-hover:border-clay group-hover:text-plaster">
                    Inspect
                  </span>
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-espresso/85 to-transparent p-6">
                  <div>
                    <h3 className="font-demeure text-2xl font-light text-plaster">{m.name}</h3>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.3em] text-plaster/60">{m.note}</p>
                  </div>
                  <span className="font-demeure text-sm font-light text-clay-soft">0{i + 1}</span>
                </figcaption>
              </button>
            </figure>
          );
        })}
        <div className="w-6 shrink-0 md:w-10" aria-hidden />
      </div>

      {/* Material Specification Dossier Modal */}
      {activeMaterial && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeMaterial.name} material dossier`}
          className="fixed inset-0 z-[90] flex items-end justify-center bg-espresso/80 p-4 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={() => setActiveMaterial(null)}
        >
          <div
            className="w-full max-w-xl border border-plaster/15 bg-espresso-soft p-7 text-plaster shadow-2xl sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-plaster/12 pb-6">
              <div className="flex items-center gap-4">
                <span
                  className="h-12 w-12 shrink-0 border border-plaster/20"
                  style={{
                    background: `linear-gradient(150deg, ${activeMaterial.tone}, color-mix(in srgb, ${activeMaterial.tone} 55%, #14110d))`,
                  }}
                />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.35em] text-clay-soft">{activeMaterial.note}</p>
                  <h3 className="mt-1 font-demeure text-3xl font-light text-plaster">{activeMaterial.name}</h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveMaterial(null)}
                className="text-[10px] uppercase tracking-[0.3em] text-stone transition-colors hover:text-plaster"
              >
                Close
              </button>
            </div>

            <dl className="mt-6 grid gap-5 text-sm">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.32em] text-stone">Origin</dt>
                <dd className="mt-1 font-light text-plaster/85">{activeMaterial.origin}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.32em] text-stone">Surface Finish</dt>
                <dd className="mt-1 font-light text-plaster/85">{activeMaterial.finish}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.32em] text-stone">Architectural Application</dt>
                <dd className="mt-1 font-light text-plaster/85">{activeMaterial.application}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.32em] text-stone">Aging & Patina</dt>
                <dd className="mt-1 font-light text-plaster/85">{activeMaterial.patina}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-plaster/12 pt-6">
              <button
                type="button"
                onClick={() => toggleSelectedMaterial(activeMaterial.name)}
                className={`border px-5 py-3 text-[10px] uppercase tracking-[0.3em] transition-colors ${
                  selectedMaterials.includes(activeMaterial.name)
                    ? "border-clay bg-clay text-espresso"
                    : "border-plaster/25 text-plaster hover:border-clay"
                }`}
              >
                {selectedMaterials.includes(activeMaterial.name)
                  ? "Selected for brief ✓"
                  : "Include in project brief"}
              </button>
              <Link
                href="/inquire"
                onClick={() => setActiveMaterial(null)}
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-clay-soft hover:text-plaster"
              >
                <span>Open commission brief</span>
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ── Workflow — complete A-to-Z 6-stage commission choreography ────── */
export function Workflow() {
  const ref = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const current = WORKFLOW.stages[activeIdx];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const t = gsap.utils.toArray<HTMLElement>("[data-wf-title] [data-line]");
      gsap.from(t, {
        yPercent: 120,
        duration: 0.9,
        stagger: 0.08,
        ease: "power4.out",
        scrollTrigger: { trigger: ref.current, start: "top 72%" },
      });
      gsap.from("[data-wf-card]", {
        opacity: 0,
        y: 28,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 68%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="workflow" className="bg-plaster-deep px-6 py-[16vh] md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-6 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay">
              <span className="h-px w-10 bg-clay/50" /> {WORKFLOW.eyebrow}
            </p>
            <h2 data-wf-title className="font-demeure text-[clamp(2.2rem,5vw,4rem)] font-light leading-[1.04]">
              {WORKFLOW.title.map((l, i) => (
                <span key={i} className="block overflow-hidden">
                  <span data-line className="inline-block">{l}</span>
                </span>
              ))}
            </h2>
          </div>
          <p className="max-w-md text-sm font-light leading-relaxed text-stone">
            {WORKFLOW.subtitle}
          </p>
        </div>

        <div data-wf-card className="grid gap-10 border-t border-ink/12 pt-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Interactive stage index */}
          <div className="flex flex-col">
            {WORKFLOW.stages.map((s, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`group flex items-baseline justify-between gap-4 border-b border-ink/12 py-5 text-left transition-colors ${
                    isActive ? "text-ink" : "text-stone hover:text-ink"
                  }`}
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`font-demeure text-sm font-light transition-colors ${
                        isActive ? "text-clay" : "text-stone/70 group-hover:text-clay"
                      }`}
                    >
                      {s.step}
                    </span>
                    <div>
                      <span className="block font-demeure text-xl font-light md:text-2xl">{s.name}</span>
                      <span className="mt-1 block text-[10px] uppercase tracking-[0.3em] text-stone">
                        {s.code} · {s.duration}
                      </span>
                    </div>
                  </div>
                  <span
                    aria-hidden
                    className={`text-xs transition-transform duration-300 ${
                      isActive ? "translate-x-0 text-clay" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active stage dossier */}
          <div className="flex flex-col justify-between border border-ink/12 bg-plaster p-7 md:p-10">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-5">
                <span className="text-[11px] uppercase tracking-[0.35em] text-clay">
                  Stage {current.step} · {current.code}
                </span>
                <span className="text-[11px] uppercase tracking-[0.3em] text-stone">
                  {current.duration}
                </span>
              </div>

              <h3 className="mt-7 font-demeure text-3xl font-light text-ink md:text-4xl">
                {current.name}
              </h3>
              <p className="mt-5 text-sm font-light leading-relaxed text-ink/80">
                {current.summary}
              </p>

              <div className="mt-8 border-t border-ink/12 pt-6">
                <p className="text-[10px] uppercase tracking-[0.35em] text-stone">
                  Studio Deliverables
                </p>
                <ul className="mt-4 space-y-2.5">
                  {current.deliverables.map((d) => (
                    <li key={d} className="flex items-baseline gap-3 text-sm font-light text-ink">
                      <span className="h-px w-4 shrink-0 self-center bg-clay/70" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-ink/12 pt-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.32em] text-stone">Client Milestone</p>
                <p className="mt-1 font-demeure text-lg font-light text-ink">{current.milestone}</p>
              </div>
              <Link
                href="/inquire"
                className="inline-flex items-center gap-3 border border-ink/25 px-6 py-3.5 text-[11px] uppercase tracking-[0.3em] text-ink transition-colors hover:border-clay hover:bg-clay hover:text-plaster"
              >
                <span>Begin Stage 01</span>
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Stats — numerals count up as they enter + atelier offices ───── */
export function Stats() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-stat-value]").forEach((el) => {
        const end = Number(el.dataset.statValue || "0");
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end, duration: 1.8, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => { el.firstChild!.textContent = String(Math.round(obj.v)); },
        });
      });
      gsap.from("[data-stat]", {
        opacity: 0, y: 30, duration: 0.9, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 78%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="studio" className="bg-plaster px-6 py-[16vh] md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <p className="mb-14 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay">
          <span className="h-px w-10 bg-clay/50" /> {STATS.eyebrow}
        </p>
        <div className="grid gap-y-14 border-t border-ink/12 pt-14 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.items.map((s) => (
            <div key={s.label} data-stat className="flex flex-col">
              <span className="font-demeure text-[clamp(3rem,7vw,5.5rem)] font-light leading-none">
                <span data-stat-value={s.value}>0</span>
                <span className="text-clay">{s.suffix}</span>
              </span>
              <span className="mt-4 max-w-[12rem] text-[11px] uppercase tracking-[0.3em] text-stone">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Milan & Paris ateliers */}
        <div className="mt-20 grid gap-8 border-t border-ink/12 pt-12 md:grid-cols-2">
          {STATS.ateliers.map((a) => (
            <div key={a.city} className="flex flex-col justify-between gap-3 border border-ink/10 bg-plaster-deep/60 p-7">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-demeure text-2xl font-light text-ink">Atelier {a.city}</h3>
                <span className="text-[10px] uppercase tracking-[0.3em] text-clay">{a.hours}</span>
              </div>
              <p className="text-sm font-light text-ink/80">{a.address}</p>
              <p className="text-[11px] uppercase tracking-[0.26em] text-stone">{a.focus}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Close — a finished room parallaxes behind the invitation ─────── */
export function Close() {
  const ref = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = ref.current!;
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // parallax: the (over-tall) image drifts up + eases out its zoom as
      // the section scrolls through — a slow, cinematic settle
      if (!reduced) {
        gsap.fromTo(
          imgRef.current,
          { yPercent: -12, scale: 1.18 },
          {
            yPercent: 12, scale: 1.06, ease: "none",
            scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      }
      const t = gsap.utils.toArray<HTMLElement>("[data-close-title] [data-line]");
      gsap.from(t, {
        yPercent: 120, duration: 1, stagger: 0.1, ease: "power4.out",
        scrollTrigger: { trigger: section, start: "top 68%" },
      });
      gsap.from("[data-close-fade]", {
        opacity: 0, y: 24, duration: 0.9, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 62%" },
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative flex h-screen items-center justify-center overflow-hidden bg-espresso text-plaster">
      {/* parallax still — over-tall so it can drift without exposing an edge */}
      <div ref={imgRef} className="absolute inset-x-0 -top-[15%] h-[130%] will-change-transform">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={CLOSE.img} alt="" aria-hidden className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/55 to-espresso/70" />
      <div className="relative z-10 px-6 text-center">
        <p data-close-fade className="mb-8 flex items-center justify-center gap-4 text-[11px] uppercase tracking-[0.45em] text-clay-soft">
          <span className="h-px w-10 bg-clay/50" /> {CLOSE.eyebrow} <span className="h-px w-10 bg-clay/50" />
        </p>
        <h2 data-close-title className="font-demeure text-[clamp(2.6rem,8vw,6.5rem)] font-light leading-[1.02]">
          {CLOSE.title.map((l, i) => (
            <span key={i} className="block overflow-hidden">
              <span data-line className="inline-block">{l}</span>
            </span>
          ))}
        </h2>
        <p data-close-fade className="mx-auto mt-7 max-w-md text-sm font-light leading-relaxed text-plaster/70">
          {CLOSE.copy}
        </p>
        <Link
          data-close-fade
          href="/inquire"
          className="mt-10 inline-flex items-center gap-3 border border-plaster/25 px-9 py-4 text-[11px] uppercase tracking-[0.35em] text-plaster transition-colors hover:border-clay hover:bg-clay hover:text-espresso"
        >
          {CLOSE.cta}
          <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}

/* ── Footer ──────────────────────────────────────────────────────── */
export function Footer() {
  return (
    <footer className="bg-plaster px-6 py-16 md:px-10">
      <div className="mx-auto max-w-[1400px] border-t border-ink/12 pt-12">
        <div className="grid gap-10 pb-12 md:grid-cols-4">
          <div>
            <Link href="/#top" className="font-demeure text-lg font-light tracking-[0.4em]">
              {BRAND.mark}
            </Link>
            <p className="mt-4 max-w-xs text-xs font-light leading-relaxed text-stone">
              {BRAND.discipline}. Designing bare shells into enduring, warm-lit homes across Europe.
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-clay">Practice</p>
            <ul className="mt-4 space-y-2.5 text-xs font-light text-ink/80">
              {NAV.map(([label, id]) => (
                <li key={id}>
                  <Link href={`/#${id}`} className="transition-colors hover:text-clay">
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/inquire" className="transition-colors hover:text-clay">
                  Start a project
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-clay">Selected Residences</p>
            <ul className="mt-4 space-y-2.5 text-xs font-light text-ink/80">
              {WORK.all.map((p) => (
                <li key={p.slug}>
                  <Link href={`/work/${p.slug}`} className="transition-colors hover:text-clay">
                    {p.name} — {p.place}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-clay">Contact</p>
            <ul className="mt-4 space-y-2.5 text-xs font-light text-ink/80">
              <li>
                <a href={`mailto:${BRAND.email}`} className="transition-colors hover:text-clay">
                  {BRAND.email}
                </a>
              </li>
              <li>{BRAND.phone}</li>
              <li className="text-stone">{BRAND.city}</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 border-t border-ink/12 pt-8 md:flex-row">
          <p className="text-[10px] uppercase tracking-[0.25em] text-stone">{BRAND.email} · {BRAND.city}</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-stone/70">{BRAND.footerNote}</p>
        </div>
      </div>
    </footer>
  );
}
