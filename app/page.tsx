import Link from "next/link";

const steps = [
  { n: "01", title: "Paste a video link", text: "Use any YouTube or MP4 link. No uploads needed." },
  { n: "02", title: "Pick your moments", text: "Choose the seconds where a lead form should pop up." },
  { n: "03", title: "Collect leads", text: "Viewers submit their details, then chat with you on WhatsApp." },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6">
      {/* Hero */}
      <section className="grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-3 py-1 text-xs font-medium text-[var(--muted)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            Interactive video lead capture
          </span>
          <h1 className="font-display mt-5 text-5xl font-extrabold leading-[1.05] sm:text-6xl">
            Turn watchers into <span className="marker">leads</span>.
          </h1>
          <p className="mt-5 max-w-md text-lg text-[var(--muted)]">
            Add timed forms to any video, capture contact details, and continue
            the conversation on WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/create" className="btn btn-primary">
              Create an interactive video →
            </Link>
            <a href="#how" className="btn btn-secondary">
              How it works
            </a>
          </div>
        </div>

        {/* Mock preview */}
        <div className="relative">
          <div className="overflow-hidden rounded-2xl border-[1.5px] border-[var(--ink)] bg-[#161616] shadow-[6px_6px_0_var(--accent)]">
            <div className="relative aspect-video">
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-700 to-zinc-900" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/55 p-4">
                <div className="w-full max-w-[230px] rounded-xl bg-white p-4 text-[var(--ink)]">
                  <p className="text-sm font-bold">Interested? Get the details</p>
                  <div className="mt-2 h-7 rounded-md border border-[var(--line)]" />
                  <div className="mt-2 h-7 rounded-md border border-[var(--line)]" />
                  <div className="mt-3 rounded-full bg-[var(--ink)] py-1.5 text-center text-xs font-semibold text-white">
                    Submit
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-[#0f0f0f] px-4 py-3 text-xs text-zinc-400">
              <span>▶</span>
              <div className="relative h-1.5 flex-1 rounded-full bg-zinc-700">
                <div className="h-full w-1/3 rounded-full bg-[var(--lime)]" />
                <span className="absolute left-1/3 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--ink)] bg-white" />
              </div>
              <span>0:05</span>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="pb-20">
        <h2 className="font-display text-3xl font-bold">How it works</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="card p-6">
              <span className="font-display text-3xl font-extrabold text-[var(--accent)]">
                {s.n}
              </span>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[var(--line)] py-8 text-center text-sm text-[var(--muted)]">
        Built with Next.js, TypeScript, Prisma and PostgreSQL
      </footer>
    </main>
  );
}