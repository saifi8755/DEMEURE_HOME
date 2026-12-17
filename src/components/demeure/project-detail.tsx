"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MATERIALS, type ProjectSpec } from "@/config";
import { Frame } from "./frame";
import { toggleSelectedMaterial, useSelectedMaterials } from "@/lib/brief-store";

gsap.registerPlugin(ScrollTrigger);

export function ProjectDetail({
  project,
  nextProject,
}: {
  project: ProjectSpec;
  nextProject: ProjectSpec;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const selectedMaterials = useSelectedMaterials();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-pd-hero]", {
        opacity: 0,
        y: 26,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
      });
      gsap.utils.toArray<HTMLElement>("[data-pd-reveal]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 28,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 84%" },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, [project.slug]);

  const projectMaterials = MATERIALS.items.filter((m) =>
    project.materialsUsed.includes(m.name)
  );

  return (
    <div ref={rootRef} className="bg-plaster text-ink">
      {/* Dark opening hero */}
      <section className="relative flex min-h-[78vh] flex-col justify-end overflow-hidden bg-espresso px-6 pb-14 pt-32 text-plaster md:px-10 md:pb-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.img}
          alt={project.name}
          className="absolute inset-0 h-full w-full object-cover opacity-75"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso via-espresso/45 to-espresso/60" />

        <div className="relative z-10 mx-auto w-full max-w-[1400px]">
          <Link
            data-pd-hero
            href="/#work"
            className="mb-8 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-clay-soft transition-colors hover:text-plaster"
          >
            <span aria-hidden>←</span>
            <span>Back to Selected Work</span>
          </Link>

          <p
            data-pd-hero
            className="text-[11px] uppercase tracking-[0.4em] text-clay-soft"
          >
            {project.tag}
          </p>
          <h1
            data-pd-hero
            className="mt-3 font-demeure text-[clamp(2.5rem,6.5vw,5.4rem)] font-light leading-[1.02] text-plaster"
          >
            {project.name}
          </h1>
          <p
            data-pd-hero
            className="mt-6 max-w-2xl text-sm font-light leading-relaxed text-plaster/80 md:text-base"
          >
            {project.summary}
          </p>
        </div>
      </section>

      {/* Specifications strip */}
      <section className="border-b border-ink/12 bg-plaster-deep px-6 py-10 md:px-10">
        <dl className="mx-auto grid max-w-[1400px] gap-6 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <dt className="text-[10px] uppercase tracking-[0.35em] text-stone">Location</dt>
            <dd className="mt-1.5 font-demeure text-xl font-light">{project.place}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.35em] text-stone">Surface Area</dt>
            <dd className="mt-1.5 font-demeure text-xl font-light">{project.area}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.35em] text-stone">Completion</dt>
            <dd className="mt-1.5 font-demeure text-xl font-light">{project.year}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.35em] text-stone">Timeline</dt>
            <dd className="mt-1.5 font-demeure text-xl font-light">{project.duration}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.35em] text-stone">Lead Direction</dt>
            <dd className="mt-1.5 font-demeure text-xl font-light">{project.leadArchitect}</dd>
          </div>
        </dl>
      </section>

      {/* Architectural Challenge & Composition */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div
          data-pd-reveal
          className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-2 lg:gap-20"
        >
          <div>
            <p className="mb-4 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay">
              <span className="h-px w-10 bg-clay/50" /> The Shell
            </p>
            <h2 className="font-demeure text-3xl font-light leading-snug md:text-4xl">
              Condition & Constraint
            </h2>
            <p className="mt-5 text-sm font-light leading-relaxed text-ink/80 md:text-base">
              {project.challenge}
            </p>
          </div>
          <div>
            <p className="mb-4 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay">
              <span className="h-px w-10 bg-clay/50" /> The Response
            </p>
            <h2 className="font-demeure text-3xl font-light leading-snug md:text-4xl">
              Architectural Composition
            </h2>
            <p className="mt-5 text-sm font-light leading-relaxed text-ink/80 md:text-base">
              {project.composition}
            </p>
          </div>
        </div>

        {/* Chapters */}
        <div
          data-pd-reveal
          className="mx-auto mt-20 grid max-w-[1400px] gap-8 border-t border-ink/12 pt-14 md:grid-cols-3"
        >
          {project.chapters.map((ch) => (
            <div key={ch.title} className="border border-ink/10 bg-plaster-deep/55 p-7">
              <h3 className="font-demeure text-2xl font-light text-ink">{ch.title}</h3>
              <span className="my-4 block h-px w-12 bg-clay/50" />
              <p className="text-sm font-light leading-relaxed text-stone">{ch.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Curated Gallery */}
      <section className="bg-espresso px-6 py-20 text-plaster md:px-10 md:py-28">
        <div className="mx-auto max-w-[1400px]">
          <p className="mb-10 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay-soft">
            <span className="h-px w-10 bg-clay/50" /> Spatial Sequence
          </p>
          <div className="grid gap-8 md:grid-cols-2">
            {project.gallery.map((g, i) => (
              <figure
                key={`${g.img}-${i}`}
                data-pd-reveal
                className={i === 0 ? "md:col-span-2" : ""}
              >
                <Frame
                  src={g.img}
                  label={g.caption}
                  className={i === 0 ? "aspect-[16/9] w-full" : "aspect-[4/3] w-full"}
                />
                <figcaption className="mt-3 text-[11px] uppercase tracking-[0.28em] text-stone">
                  0{i + 1} — {g.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Material Palette Used */}
      <section className="bg-plaster-deep px-6 py-20 md:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-4 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay">
                <span className="h-px w-10 bg-clay/50" /> Specified Palette
              </p>
              <h2 className="font-demeure text-3xl font-light md:text-4xl">
                Materials composed for this residence
              </h2>
            </div>
            <p className="text-xs font-light text-stone">
              Click any surface to add it to your project inquiry brief.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {projectMaterials.map((m) => {
              const active = selectedMaterials.includes(m.name);
              return (
                <button
                  key={m.slug}
                  type="button"
                  onClick={() => toggleSelectedMaterial(m.name)}
                  className={`flex flex-col justify-between border p-5 text-left transition-colors ${
                    active
                      ? "border-clay bg-plaster"
                      : "border-ink/12 bg-plaster/60 hover:border-clay/60"
                  }`}
                >
                  <div>
                    <div
                      className="h-20 w-full border border-ink/10"
                      style={{
                        background: `linear-gradient(150deg, ${m.tone}, color-mix(in srgb, ${m.tone} 55%, #14110d))`,
                      }}
                    />
                    <h3 className="mt-4 font-demeure text-xl font-light">{m.name}</h3>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.28em] text-stone">
                      {m.note}
                    </p>
                  </div>
                  <span className="mt-4 text-[10px] uppercase tracking-[0.28em] text-clay">
                    {active ? "In brief ✓" : "+ Add to brief"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Commission CTA + Next Residence */}
      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-10 border-t border-ink/12 pt-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-[11px] uppercase tracking-[0.35em] text-clay">
              Commission Workflow
            </p>
            <h2 className="mt-3 font-demeure text-3xl font-light md:text-4xl">
              Envisioning a similar space?
            </h2>
            <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-stone">
              Begin Stage 01 with our studio, carrying {project.name} as your architectural reference.
            </p>
            <Link
              href={`/inquire?reference=${project.slug}`}
              className="mt-7 inline-flex items-center gap-3 border border-ink/25 bg-ink px-8 py-4 text-[11px] uppercase tracking-[0.35em] text-plaster transition-colors hover:border-clay hover:bg-clay"
            >
              <span>Start a project with this reference</span>
              <span aria-hidden>→</span>
            </Link>
          </div>

          <Link
            href={`/work/${nextProject.slug}`}
            className="group flex items-center justify-between gap-6 border border-ink/12 bg-plaster-deep p-7 transition-colors hover:border-clay"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-stone">
                Next Residence
              </p>
              <h3 className="mt-2 font-demeure text-2xl font-light text-ink md:text-3xl">
                {nextProject.name}
              </h3>
              <p className="mt-1 text-[11px] uppercase tracking-[0.25em] text-stone">
                {nextProject.place} · {nextProject.area}
              </p>
            </div>
            <span
              aria-hidden
              className="text-xl text-clay transition-transform duration-300 group-hover:translate-x-2"
            >
              →
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
