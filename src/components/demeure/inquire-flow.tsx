"use client";

import { useState } from "react";
import Link from "next/link";
import { BRAND, MATERIALS, STATS, WORK, WORKFLOW } from "@/config";
import { toggleSelectedMaterial, useSelectedMaterials } from "@/lib/brief-store";
import type { StoredInquiry } from "@/app/api/inquiries/route";

const TYPOLOGIES = [
  "Penthouse",
  "Private Residence",
  "Haussmannian Apartment",
  "Country Villa",
  "Gallery / Private Salon",
];

const TIMELINES = [
  "Immediate (Site ready)",
  "3 – 6 months",
  "6 – 12 months",
  "Exploratory / Pre-acquisition",
];

const SERVICES = [
  "Full Interior Architecture",
  "Spatial Reconfiguration",
  "Custom Joinery & Stonework",
  "Architectural Lighting Choreography",
  "Furniture, Textiles & Art Curation",
];

const BUDGET_TIERS = [
  "€180k – €350k",
  "€350k – €750k",
  "€750k – €1.5M",
  "€1.5M+ (Full Turnkey Estate)",
];

const STEPS = [
  { n: "01", label: "The Space" },
  { n: "02", label: "Scope" },
  { n: "03", label: "Palette" },
  { n: "04", label: "Brief" },
];

export function InquireFlow({ initialReference = "" }: { initialReference?: string }) {
  const [step, setStep] = useState(0);
  const [typology, setTypology] = useState("Penthouse");
  const [location, setLocation] = useState("");
  const [areaSqm, setAreaSqm] = useState("");
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [referenceProject, setReferenceProject] = useState(initialReference);
  const [services, setServices] = useState<string[]>([SERVICES[0], SERVICES[2]]);
  const [budgetTier, setBudgetTier] = useState(BUDGET_TIERS[1]);
  const selectedMaterials = useSelectedMaterials();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<StoredInquiry | null>(null);

  const toggleService = (item: string) => {
    setServices((prev) =>
      prev.includes(item) ? prev.filter((s) => s !== item) : [...prev, item]
    );
  };

  const canAdvance = () => {
    if (step === 0) return Boolean(typology && location.trim());
    if (step === 1) return services.length > 0;
    return true;
  };

  const handleNext = () => {
    setError(null);
    if (!canAdvance()) {
      setError(
        step === 0
          ? "Please enter the city or location of your space to continue."
          : "Please select at least one architectural scope."
      );
      return;
    }
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim()) {
      setError("Please provide your name and email address.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          typology,
          location,
          areaSqm,
          timeline,
          referenceProject,
          services,
          budgetTier,
          materials: selectedMaterials,
          name,
          email,
          phone,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit your brief. Please check your details.");
        return;
      }
      setSubmitted(data.inquiry as StoredInquiry);
    } catch {
      setError("Network error while sending your brief. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    const atelierInfo = STATS.ateliers.find((a) => a.city === submitted.atelier) ?? STATS.ateliers[0];
    return (
      <section className="min-h-screen bg-espresso px-6 pb-24 pt-32 text-plaster md:px-10">
        <div className="mx-auto max-w-3xl border border-plaster/15 bg-espresso-soft p-8 md:p-12">
          <p className="text-[10px] uppercase tracking-[0.4em] text-clay-soft">
            Commission Dossier Registered · {submitted.id}
          </p>
          <h1 className="mt-4 font-demeure text-4xl font-light leading-tight md:text-5xl">
            Thank you, {submitted.name}.
          </h1>
          <p className="mt-5 text-sm font-light leading-relaxed text-plaster/75">
            Your brief has been assigned to our <strong className="font-normal text-plaster">Atelier {submitted.atelier}</strong> direction team. A senior architect will respond within 48 hours to schedule Stage 01 ({WORKFLOW.stages[0].name}).
          </p>

          <dl className="mt-9 grid gap-6 border-y border-plaster/12 py-8 sm:grid-cols-2">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.3em] text-stone">Space & Location</dt>
              <dd className="mt-1 font-demeure text-xl font-light">
                {submitted.typology} · {submitted.location}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.3em] text-stone">Area & Timeline</dt>
              <dd className="mt-1 font-demeure text-xl font-light">
                {submitted.areaSqm} · {submitted.timeline}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.3em] text-stone">Scope</dt>
              <dd className="mt-1 text-xs font-light leading-relaxed text-plaster/80">
                {submitted.services.join(" · ") || "Full Interior Architecture"}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.3em] text-stone">Material Direction</dt>
              <dd className="mt-1 text-xs font-light leading-relaxed text-plaster/80">
                {submitted.materials.length > 0
                  ? submitted.materials.join(" · ")
                  : "Curated during Stage 03"}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-clay-soft">Assigned Atelier</p>
              <p className="mt-1 text-xs font-light text-plaster/80">{atelierInfo.address}</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/"
                className="border border-plaster/25 px-6 py-3.5 text-[10px] uppercase tracking-[0.32em] text-plaster transition-colors hover:border-clay hover:bg-clay hover:text-espresso"
              >
                Return to Studio
              </Link>
              <Link
                href="/#workflow"
                className="border border-clay/50 px-6 py-3.5 text-[10px] uppercase tracking-[0.32em] text-clay-soft transition-colors hover:border-clay hover:text-plaster"
              >
                Review Workflow
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-plaster px-6 pb-24 pt-32 text-ink md:px-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-ink/12 pb-10 md:flex-row md:items-end">
          <div>
            <Link
              href="/"
              className="mb-6 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-clay hover:text-ink"
            >
              <span aria-hidden>←</span>
              <span>Back to {BRAND.mark}</span>
            </Link>
            <h1 className="font-demeure text-[clamp(2.4rem,5.5vw,4.5rem)] font-light leading-[1.03]">
              Begin a commission.
            </h1>
            <p className="mt-4 max-w-lg text-sm font-light leading-relaxed text-stone">
              Stage 01 of our six-step architectural workflow. Share the proportions of your space and the surfaces that move you.
            </p>
          </div>

          {/* Stepper indicator */}
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {STEPS.map((s, idx) => (
              <button
                key={s.n}
                type="button"
                onClick={() => {
                  if (idx <= step || canAdvance()) {
                    setError(null);
                    setStep(idx);
                  }
                }}
                className={`border px-4 py-2.5 text-left transition-colors ${
                  idx === step
                    ? "border-ink bg-ink text-plaster"
                    : idx < step
                    ? "border-clay/50 bg-plaster-deep text-ink"
                    : "border-ink/12 text-stone"
                }`}
              >
                <span className="block text-[9px] uppercase tracking-[0.3em] opacity-75">{s.n}</span>
                <span className="block font-demeure text-sm font-light">{s.label}</span>
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          {/* Active Step Card */}
          <div className="border border-ink/12 bg-plaster-deep/55 p-7 md:p-10">
            {step === 0 && (
              <div className="space-y-8">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.35em] text-clay">
                    01 · Residence Typology
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {TYPOLOGIES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTypology(t)}
                        className={`border px-4 py-2.5 text-xs font-light transition-colors ${
                          typology === t
                            ? "border-clay bg-clay text-plaster"
                            : "border-ink/15 bg-plaster text-ink hover:border-clay"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[10px] uppercase tracking-[0.35em] text-stone">
                      City / Location *
                    </span>
                    <input
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Milan, Paris, Lake Como"
                      className="mt-2 w-full border border-ink/20 bg-plaster px-4 py-3 text-sm font-light text-ink placeholder:text-stone/60 focus:border-clay focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[10px] uppercase tracking-[0.35em] text-stone">
                      Approximate Area (m²)
                    </span>
                    <input
                      type="text"
                      value={areaSqm}
                      onChange={(e) => setAreaSqm(e.target.value)}
                      placeholder="e.g. 240 m²"
                      className="mt-2 w-full border border-ink/20 bg-plaster px-4 py-3 text-sm font-light text-ink placeholder:text-stone/60 focus:border-clay focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[10px] uppercase tracking-[0.35em] text-stone">
                      Target Timeline
                    </span>
                    <select
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="mt-2 w-full border border-ink/20 bg-plaster px-4 py-3 text-sm font-light text-ink focus:border-clay focus:outline-none"
                    >
                      {TIMELINES.map((tl) => (
                        <option key={tl} value={tl}>
                          {tl}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-[10px] uppercase tracking-[0.35em] text-stone">
                      Reference Residence (Optional)
                    </span>
                    <select
                      value={referenceProject}
                      onChange={(e) => setReferenceProject(e.target.value)}
                      className="mt-2 w-full border border-ink/20 bg-plaster px-4 py-3 text-sm font-light text-ink focus:border-clay focus:outline-none"
                    >
                      <option value="">None selected</option>
                      {WORK.all.map((p) => (
                        <option key={p.slug} value={p.slug}>
                          {p.name} ({p.place})
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-8">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.35em] text-clay">
                    02 · Architectural Scope
                  </p>
                  <p className="mt-2 text-xs font-light text-stone">
                    Select all disciplines required for your commission.
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {SERVICES.map((srv) => {
                      const active = services.includes(srv);
                      return (
                        <button
                          key={srv}
                          type="button"
                          onClick={() => toggleService(srv)}
                          className={`flex items-center justify-between border px-4 py-3.5 text-left text-xs font-light transition-colors ${
                            active
                              ? "border-clay bg-clay text-plaster"
                              : "border-ink/15 bg-plaster text-ink hover:border-clay"
                          }`}
                        >
                          <span>{srv}</span>
                          <span aria-hidden>{active ? "✓" : "+"}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.35em] text-clay">
                    Estimated Construction & Furnishing Envelope
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {BUDGET_TIERS.map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setBudgetTier(tier)}
                        className={`border px-4 py-3 text-left text-xs font-light transition-colors ${
                          budgetTier === tier
                            ? "border-ink bg-ink text-plaster"
                            : "border-ink/15 bg-plaster text-ink hover:border-clay"
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.35em] text-clay">
                    03 · Material Direction
                  </p>
                  <p className="mt-2 text-xs font-light text-stone">
                    Select surfaces from the Demeure palette to guide your Stage 03 physical sample box.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                  {MATERIALS.items.map((m) => {
                    const active = selectedMaterials.includes(m.name);
                    return (
                      <button
                        key={m.slug}
                        type="button"
                        onClick={() => toggleSelectedMaterial(m.name)}
                        className={`border p-4 text-left transition-colors ${
                          active
                            ? "border-clay bg-plaster"
                            : "border-ink/12 bg-plaster/60 hover:border-clay/60"
                        }`}
                      >
                        <div
                          className="h-16 w-full border border-ink/10"
                          style={{
                            background: `linear-gradient(150deg, ${m.tone}, color-mix(in srgb, ${m.tone} 55%, #14110d))`,
                          }}
                        />
                        <p className="mt-3 font-demeure text-lg font-light text-ink">{m.name}</p>
                        <p className="mt-0.5 text-[10px] uppercase tracking-[0.25em] text-stone">{m.note}</p>
                        <p className="mt-3 text-[10px] uppercase tracking-[0.28em] text-clay">
                          {active ? "Included ✓" : "+ Include"}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.35em] text-clay">
                    04 · Contact & Architectural Brief
                  </p>
                  <p className="mt-2 text-xs font-light text-stone">
                    Share how to reach you and how you envision living in the finished rooms.
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[10px] uppercase tracking-[0.35em] text-stone">
                      Full Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-2 w-full border border-ink/20 bg-plaster px-4 py-3 text-sm font-light text-ink placeholder:text-stone/60 focus:border-clay focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[10px] uppercase tracking-[0.35em] text-stone">
                      Email Address *
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="mt-2 w-full border border-ink/20 bg-plaster px-4 py-3 text-sm font-light text-ink placeholder:text-stone/60 focus:border-clay focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-[10px] uppercase tracking-[0.35em] text-stone">
                    Telephone (Optional)
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+39 / +33 ..."
                    className="mt-2 w-full border border-ink/20 bg-plaster px-4 py-3 text-sm font-light text-ink placeholder:text-stone/60 focus:border-clay focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-[10px] uppercase tracking-[0.35em] text-stone">
                    Notes on Light, Rhythm & Condition of the Space
                  </span>
                  <textarea
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Current state of the shell, desired mood, hosting needs, or acquisition timeline..."
                    className="mt-2 w-full border border-ink/20 bg-plaster px-4 py-3 text-sm font-light text-ink placeholder:text-stone/60 focus:border-clay focus:outline-none"
                  />
                </label>
              </div>
            )}

            {error && (
              <p role="alert" className="mt-6 border border-destructive/30 bg-destructive/10 px-4 py-3 text-xs text-destructive">
                {error}
              </p>
            )}

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-ink/12 pt-6">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    setStep((s) => s - 1);
                  }}
                  className="border border-ink/20 px-6 py-3.5 text-[11px] uppercase tracking-[0.3em] text-ink transition-colors hover:border-ink"
                >
                  ← Previous
                </button>
              ) : (
                <span className="text-[10px] uppercase tracking-[0.3em] text-stone">
                  Step 01 of 04
                </span>
              )}

              {step < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="border border-ink bg-ink px-8 py-3.5 text-[11px] uppercase tracking-[0.32em] text-plaster transition-colors hover:border-clay hover:bg-clay"
                >
                  Continue →
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={submitting}
                  className="border border-clay bg-clay px-8 py-3.5 text-[11px] uppercase tracking-[0.32em] text-plaster transition-colors hover:bg-ink disabled:opacity-60"
                >
                  {submitting ? "Registering Brief..." : "Submit Commission Brief →"}
                </button>
              )}
            </div>
          </div>

          {/* Live Brief Summary Sidebar */}
          <aside className="flex flex-col justify-between border border-ink/12 bg-espresso p-7 text-plaster md:p-9">
            <div>
              <p className="text-[10px] uppercase tracking-[0.38em] text-clay-soft">
                Live Commission Dossier
              </p>
              <h2 className="mt-3 font-demeure text-2xl font-light">
                {typology}
              </h2>
              <p className="mt-1 text-xs font-light text-plaster/70">
                {location.trim() || "Location pending"} {areaSqm ? `· ${areaSqm}` : ""}
              </p>

              <dl className="mt-8 space-y-5 border-t border-plaster/12 pt-6 text-xs">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.3em] text-stone">Timeline</dt>
                  <dd className="mt-1 font-light text-plaster/85">{timeline}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.3em] text-stone">Disciplines</dt>
                  <dd className="mt-1 font-light leading-relaxed text-plaster/85">
                    {services.length > 0 ? services.join(" · ") : "None selected"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.3em] text-stone">Investment Band</dt>
                  <dd className="mt-1 font-light text-plaster/85">{budgetTier}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.3em] text-stone">Selected Palette</dt>
                  <dd className="mt-1 font-light leading-relaxed text-plaster/85">
                    {selectedMaterials.length > 0
                      ? selectedMaterials.join(" · ")
                      : "Optional — curate in Step 03"}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-10 border-t border-plaster/12 pt-6 text-[11px] font-light leading-relaxed text-stone">
              <p className="text-[10px] uppercase tracking-[0.32em] text-clay-soft">
                What happens next
              </p>
              <p className="mt-2">
                {WORKFLOW.stages[0].summary}
              </p>
            </div>
          </aside>
        </form>
      </div>
    </section>
  );
}
