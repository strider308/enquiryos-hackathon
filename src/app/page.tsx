import Link from "next/link";

const steps = [
  ["01", "Capture", "Add an enquiry from any common customer channel."],
  ["02", "Classify", "Identify intent, lead quality, urgency, and missing context."],
  ["03", "Reply", "Generate a clear, on-brand draft with a useful next step."],
];

export default function LandingPage() {
  return (
    <main data-testid="landing-page">
      <section className="overflow-hidden bg-gradient-to-br from-teal-950 via-teal-900 to-slate-900 px-5 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">TestSprite Hackathon Season 3</p>
          <h1 className="max-w-4xl text-5xl font-black leading-tight tracking-tight sm:text-7xl">Turn messy enquiries into qualified leads.</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-teal-50">EnquiryOS helps small businesses classify incoming enquiries, identify lead quality, and draft safe, ready-to-send replies.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link data-testid="launch-workspace-button" href="/workspace" className="rounded-lg bg-amber-300 px-6 py-3 font-bold text-slate-950 hover:bg-amber-200">Launch Demo Workspace</Link>
            <Link data-testid="submit-sample-enquiry-button" href="/enquiries/new" className="rounded-lg border border-white/40 px-6 py-3 font-bold hover:bg-white/10">Submit Sample Enquiry</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-20 md:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-teal-700">The problem</p>
          <h2 className="mt-3 text-3xl font-bold">Good leads get buried in scattered inboxes.</h2>
        </div>
        <p className="text-lg leading-8 text-stone-600">Customer messages arrive with missing details, mixed urgency, and no consistent follow-up. Small teams lose time reading, sorting, and rewriting the same questions.</p>
      </section>

      <section className="bg-white px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-700">How EnquiryOS works</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map(([number, title, text]) => (
              <article key={number} className="rounded-2xl border border-stone-200 p-6">
                <span className="font-mono text-sm text-teal-700">{number}</span>
                <h3 className="mt-8 text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-7 text-stone-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-20 md:grid-cols-2">
        <article className="rounded-2xl bg-amber-100 p-8">
          <h2 className="text-2xl font-bold">What this demo includes</h2>
          <p className="mt-3 leading-7 text-stone-700">A sample owner dashboard, manual enquiry intake, deterministic classification, and safe reply drafting—no login, database, or fragile external AI dependency.</p>
        </article>
        <article className="rounded-2xl bg-teal-900 p-8 text-white">
          <h2 className="text-2xl font-bold">The TestSprite loop</h2>
          <p className="mt-3 leading-7 text-teal-50">Codex builds the feature. TestSprite checks the live deployment. Failures become focused fixes. Every real iteration is recorded in LOOP.md.</p>
        </article>
      </section>
    </main>
  );
}
