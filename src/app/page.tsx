import Link from "next/link";

const statistics = [
  { label: "immersive launches", value: "48" },
  { label: "markets activated", value: "19" },
  { label: "retention lift", value: "4.6×" },
];

const capabilities = [
  {
    title: "Narrative Operating System",
    description:
      "Adaptive story architecture for products, spaces, and services that keeps every touchpoint in sync.",
    focus: ["Story matrices", "Interaction lexicons"],
  },
  {
    title: "Spatial Identity",
    description:
      "Multisensory design systems choreographing light, sound, and material to build memorable presence.",
    focus: ["Spatial soundtracking", "Holographic palettes"],
  },
  {
    title: "Continuum Intelligence",
    description:
      "Living brand intelligence layer that senses culture, forecasts resonance, and orchestrates rapid response.",
    focus: ["Signal triage", "Sentiment motion"],
  },
];

const caseStudies = [
  {
    title: "Aurora Rail Collective",
    summary:
      "Reimagined regional transit as a cinematic voyage with adaptive lighting, sonic signatures, and responsive commuter portals.",
    metricLabel: "Commuter satisfaction shift",
    metricValue: "+61%",
    category: "Mobility Futures",
  },
  {
    title: "Seaflora Nutrients",
    summary:
      "Bio-led brand ecosystem translating ocean-farmed ingredients into synesthetic tasting rituals across retail and web.",
    metricLabel: "Dwell time increase",
    metricValue: "3.4×",
    category: "Regenerative Food",
  },
  {
    title: "Praxis Atlas",
    summary:
      "Launched a knowledge commons for frontier teams with modular narrative building blocks and ambient collaboration cues.",
    metricLabel: "North-star adoption",
    metricValue: "92%",
    category: "Knowledge Networks",
  },
];

const process = [
  {
    title: "Immersion Lab",
    description:
      "Map collective intuition, inspirational artifacts, and competitive noise into a coherent resonance profile.",
  },
  {
    title: "Narrative Constellations",
    description:
      "Compose the tonal spine, sensory palette, and adaptive rituals that will anchor every future release.",
  },
  {
    title: "Living Systems",
    description:
      "Deploy modular components, realtime signal processing, and steward dashboards that let teams scale gracefully.",
  },
];

const testimonials = [
  {
    quote:
      "They transformed a functional product into a world people are proud to join. Every launch now feels like a cultural event.",
    name: "Isabela Quinn",
    title: "CCO, Lumen Orbital",
  },
  {
    quote:
      "Mirmbrema gave us a vocabulary to bridge hardware, software, and space. The continuity they engineer is unmatched.",
    name: "Milan Radev",
    title: "Founder, Loopfield Labs",
  },
];

const signalBeacons = [
  {
    title: "Sonic Anthropology",
    description:
      "Field recordings stitched into adaptive onboarding rituals keep remote teams tethered to shared purpose.",
  },
  {
    title: "Material Grammars",
    description:
      "Predictive palettes translate product telemetry into color, light, and scent cues for physical activations.",
  },
  {
    title: "Cultural Weather",
    description:
      "Live dashboards surface emergent narratives, giving teams a humane compass before metrics move.",
  },
];

const insights = [
  {
    title: "Why story architecture beats campaign cycles",
    readTime: "7 min",
  },
  {
    title: "Designing with spatial audio as brand connective tissue",
    readTime: "5 min",
  },
  {
    title: "Ritual prototyping: building habits before product launch",
    readTime: "9 min",
  },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden pb-16">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute left-1/2 top-[18rem] h-[680px] w-[680px] -translate-x-1/2 rounded-full bg-cyan-400/20 blur-[180px]" />
        <div className="absolute -left-32 top-24 h-72 w-72 rounded-full bg-violet-500/25 blur-[120px]" />
        <div className="absolute -bottom-20 right-10 h-80 w-80 rounded-full bg-emerald-400/20 blur-[150px]" />
      </div>
      <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-32 px-6 pb-24 pt-16 sm:px-10 lg:px-16">
        <header className="flex flex-col gap-10 rounded-3xl border border-white/10 bg-black/20 px-8 py-6 backdrop-blur">
          <div className="flex items-center justify-between gap-6">
            <Link
              href="#top"
              className="flex items-center gap-3 text-sm uppercase tracking-[0.34em] text-sky-200"
            >
              <span className="h-2 w-2 rounded-full bg-gradient-to-br from-teal-300 to-sky-500 shadow-[0_0_20px_rgba(56,189,248,0.8)]" />
              Mirmbrema
            </Link>
            <nav className="hidden items-center gap-6 text-sm text-slate-200/80 md:flex">
              <Link href="#vision" className="transition hover:text-white">
                Vision
              </Link>
              <Link href="#capabilities" className="transition hover:text-white">
                Capabilities
              </Link>
              <Link href="#casework" className="transition hover:text-white">
                Casework
              </Link>
              <Link href="#process" className="transition hover:text-white">
                Process
              </Link>
              <Link href="#signals" className="transition hover:text-white">
                Signals
              </Link>
            </nav>
            <Link
              href="#partner"
              className="group flex items-center gap-2 rounded-full border border-sky-300/60 px-5 py-2 text-sm font-medium text-sky-100 transition hover:border-sky-200 hover:shadow-[0_0_24px_rgba(56,189,248,0.35)]"
            >
              Start a Dialogue
              <span className="transition group-hover:translate-x-0.5">↗</span>
            </Link>
          </div>
          <div className="grid gap-10 md:grid-cols-[3fr_2fr]">
            <div className="flex flex-col gap-8" id="vision">
              <div className="rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.3em] text-sky-100/80">
                Immersive Brand Orchestration ↺
              </div>
              <h1 className="text-4xl font-medium leading-[1.08] text-slate-50 sm:text-5xl lg:text-6xl">
                We design living worlds that let teams scale intimacy, surprise,
                and trust.
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-slate-200/80 sm:text-lg">
                Mirmbrema is a studio of narrative engineers, sonic
                choreographers, and system architects. We fuse speculative
                futures research with measurable commercial rigor so your brand
                resonates before, during, and long after launch.
              </p>
              <div className="flex flex-wrap gap-4 text-sm text-slate-200/70">
                {statistics.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex min-w-[10rem] flex-1 flex-col rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4"
                  >
                    <span className="text-2xl font-semibold text-sky-100">
                      {stat.value}
                    </span>
                    <span className="uppercase tracking-[0.18em] text-xs text-slate-300/70">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <span className="text-xs uppercase tracking-[0.26em] text-slate-200/60">
                Active Programs
              </span>
              <div className="flex flex-col gap-4 text-sm text-slate-100/80">
                <div className="rounded-2xl border border-sky-200/20 bg-sky-100/[0.08] p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-slate-100">Mirmbrema Atlas</p>
                    <span className="text-xs uppercase tracking-[0.22em] text-teal-100">
                      02.2025
                    </span>
                  </div>
                  <p className="pt-2 text-xs text-slate-100/70">
                    A private library of rituals, spatial blueprints, and sonic
                    sketches for partners.
                  </p>
                </div>
                <div className="rounded-2xl border border-fuchsia-200/20 bg-fuchsia-100/[0.08] p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-slate-100">
                      Resonance Cohort IV
                    </p>
                    <span className="text-xs uppercase tracking-[0.22em] text-fuchsia-100">
                      OPEN
                    </span>
                  </div>
                  <p className="pt-2 text-xs text-slate-100/70">
                    Eight-week residency accelerating teams from static
                    messaging to living ecosystems.
                  </p>
                </div>
              </div>
              <Link
                href="#signals"
                className="inline-flex items-center justify-center rounded-full bg-sky-200/20 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-sky-100 transition hover:bg-sky-200/30"
              >
                Tune into Signal Beacon ↻
              </Link>
            </div>
          </div>
        </header>

        <section
          id="capabilities"
          className="grid gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-10 backdrop-blur lg:grid-cols-3"
        >
          <div className="flex flex-col gap-4 lg:col-span-3">
            <span className="text-xs uppercase tracking-[0.3em] text-sky-100/70">
              Capabilities
            </span>
            <h2 className="text-3xl font-semibold text-slate-50 lg:text-4xl">
              Modular teams, singular story. We craft the connective tissue that
              keeps every release coherent.
            </h2>
          </div>
          {capabilities.map((capability) => (
            <div
              key={capability.title}
              className="group flex flex-col justify-between gap-5 rounded-3xl border border-white/10 bg-slate-900/40 p-6 transition hover:border-sky-200/40 hover:bg-slate-900/60"
            >
              <div className="space-y-4">
                <h3 className="text-xl font-medium text-slate-50">
                  {capability.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-200/75">
                  {capability.description}
                </p>
              </div>
              <ul className="flex flex-wrap gap-2 text-xs text-slate-200/70">
                {capability.focus.map((focus) => (
                  <li
                    key={focus}
                    className="rounded-full border border-sky-200/25 bg-sky-100/[0.06] px-3 py-1 uppercase tracking-[0.18em]"
                  >
                    {focus}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section
          id="casework"
          className="grid gap-8 rounded-3xl border border-white/10 bg-black/30 px-10 py-12 backdrop-blur"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] text-sky-100/70">
                Selected Casework
              </span>
              <h2 className="text-3xl font-semibold text-slate-50 lg:text-4xl">
                Context-rich experiences that translate vision into measurable
                momentum.
              </h2>
            </div>
            <Link
              href="#partner"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-slate-100 transition hover:border-sky-200/40 hover:text-white"
            >
              Request dossiers ↗
            </Link>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <article
                key={study.title}
                className="group flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-sky-200/40 hover:bg-slate-900/50"
              >
                <div className="text-xs uppercase tracking-[0.28em] text-sky-100/70">
                  {study.category}
                </div>
                <h3 className="text-2xl font-medium text-slate-50">
                  {study.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-200/75">
                  {study.summary}
                </p>
                <div className="flex items-baseline gap-3 pt-2 text-sky-100">
                  <span className="text-3xl font-semibold">
                    {study.metricValue}
                  </span>
                  <span className="text-xs uppercase tracking-[0.24em] text-slate-200/65">
                    {study.metricLabel}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="process"
          className="grid gap-10 rounded-3xl border border-white/10 bg-white/[0.03] px-10 py-12 backdrop-blur"
        >
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] text-sky-100/70">
              Process
            </span>
            <h2 className="text-3xl font-semibold text-slate-50 lg:text-4xl">
              A rhythm of immersion, orchestration, and stewardship that keeps
              teams aligned with the pulse of their public.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {process.map((phase, index) => (
              <div
                key={phase.title}
                className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/40 p-6 transition hover:border-sky-200/40 hover:bg-slate-900/60"
              >
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-sky-100/70">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-sky-200/30 bg-sky-100/[0.05] text-slate-100">
                    0{index + 1}
                  </span>
                  Phase
                </div>
                <h3 className="text-xl font-medium text-slate-50">
                  {phase.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-200/75">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="signals"
          className="grid gap-8 rounded-3xl border border-teal-200/20 bg-teal-100/[0.08] px-10 py-12 text-slate-900"
        >
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] text-teal-900/60">
              Signal Beacon
            </span>
            <h2 className="text-3xl font-semibold text-slate-900 lg:text-4xl">
              Weekly transmissions decoding emergent cultural patterns and how
              to translate them into rituals worth repeating.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {signalBeacons.map((signal) => (
              <article
                key={signal.title}
                className="flex flex-col gap-4 rounded-3xl border border-teal-900/10 bg-white/70 p-6 shadow-xl shadow-teal-900/10 transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <h3 className="text-lg font-semibold tracking-tight">
                  {signal.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-700">
                  {signal.description}
                </p>
              </article>
            ))}
          </div>
          <div className="flex flex-col gap-3 rounded-3xl border-2 border-dashed border-teal-900/20 bg-white/80 p-6 text-sm text-slate-700 md:flex-row md:items-center md:justify-between">
            <p className="font-medium">
              Receive the weekly synthesis and invites to closed-door salons.
            </p>
            <form className="flex w-full flex-col gap-3 md:w-auto md:flex-row">
              <input
                type="email"
                required
                placeholder="signal@yourdomain.com"
                className="w-full rounded-full border border-teal-900/20 bg-white px-4 py-2 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-200"
              />
              <button
                type="submit"
                className="rounded-full bg-slate-900 px-5 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-slate-800"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>

        <section className="grid gap-8 rounded-3xl border border-white/10 bg-white/[0.04] px-10 py-12 backdrop-blur lg:grid-cols-[3fr_2fr]">
          <div className="space-y-6">
            <span className="text-xs uppercase tracking-[0.3em] text-sky-100/70">
              Testimonials
            </span>
            <h2 className="text-3xl font-semibold text-slate-50 lg:text-4xl">
              Partners stay because we build systems they can steward without us.
            </h2>
            <div className="grid gap-6">
              {testimonials.map((testimonial) => (
                <blockquote
                  key={testimonial.name}
                  className="rounded-3xl border border-white/10 bg-slate-900/50 p-6 text-sm leading-relaxed text-slate-200/80"
                >
                  “{testimonial.quote}”
                  <footer className="mt-4 text-xs uppercase tracking-[0.2em] text-slate-300/70">
                    {testimonial.name} · {testimonial.title}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-slate-900/50 p-6 text-sm text-slate-200/75">
            <span className="text-xs uppercase tracking-[0.26em] text-slate-200/60">
              Latest Field Notes
            </span>
            <ul className="space-y-4">
              {insights.map((insight) => (
                <li key={insight.title} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                  <p className="font-medium text-slate-50">{insight.title}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-300/60">
                    {insight.readTime} read
                  </p>
                </li>
              ))}
            </ul>
            <Link
              href="#partner"
              className="inline-flex items-center gap-2 rounded-full border border-sky-200/30 px-4 py-2 text-xs uppercase tracking-[0.24em] text-slate-100 transition hover:border-sky-200/50"
            >
              Browse archive ↺
            </Link>
          </div>
        </section>

        <section
          id="partner"
          className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/70 to-slate-950/90 px-10 py-14 backdrop-blur"
        >
          <div className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:items-center">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] text-sky-100/70">
                Partnership
              </span>
              <h2 className="text-3xl font-semibold text-slate-50 lg:text-4xl">
                Open for two new ecosystem partners starting April 2025.
              </h2>
              <p className="text-sm leading-relaxed text-slate-200/75">
                Share the realities you are navigating and where resonance is
                breaking down. We will assemble a bespoke immersion sprint that
                captures your internal rhythm and the experience your audiences
                crave.
              </p>
            </div>
            <form className="grid gap-4 text-sm text-slate-900">
              <div className="grid gap-2">
                <label className="text-xs uppercase tracking-[0.2em] text-slate-200/70">
                  Contact
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="rounded-2xl border border-white/10 bg-white/90 px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-300/40"
                  required
                />
              </div>
              <div className="grid gap-2">
                <label className="text-xs uppercase tracking-[0.2em] text-slate-200/70">
                  Organization
                </label>
                <input
                  type="text"
                  placeholder="Team or venture"
                  className="rounded-2xl border border-white/10 bg-white/90 px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-300/40"
                  required
                />
              </div>
              <div className="grid gap-2">
                <label className="text-xs uppercase tracking-[0.2em] text-slate-200/70">
                  Focus
                </label>
                <textarea
                  placeholder="Tell us about the release, ritual, or experience you want to reimagine."
                  rows={4}
                  className="resize-none rounded-2xl border border-white/10 bg-white/90 px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-300/40"
                  required
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-sky-400/80 px-6 py-3 text-xs font-semibold uppercase tracking-[0.26em] text-slate-900 transition hover:bg-sky-300"
              >
                Initiate Discovery
              </button>
            </form>
          </div>
        </section>
      </main>
      <footer className="mx-auto mt-16 flex w-full max-w-6xl flex-col gap-4 px-6 pb-10 text-xs uppercase tracking-[0.26em] text-slate-200/60 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
        <p>© {new Date().getFullYear()} Mirmbrema Studio</p>
        <div className="flex gap-4">
          <Link href="#vision" className="hover:text-white">
            Vision
          </Link>
          <Link href="#capabilities" className="hover:text-white">
            Capabilities
          </Link>
          <Link href="#signals" className="hover:text-white">
            Signals
          </Link>
          <a
            href="mailto:hello@mirmbrema.studio"
            className="hover:text-white"
          >
            hello@mirmbrema.studio
          </a>
        </div>
      </footer>
    </div>
  );
}
