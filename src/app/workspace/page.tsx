import Link from "next/link";
import { demoBusiness, demoEnquiries } from "@/lib/enquiry/demoData";

export default function WorkspacePage() {
  const metrics = [
    ["Total enquiries", demoEnquiries.length, "metrics-total-enquiries"],
    ["Qualified leads", demoEnquiries.filter((item) => ["Hot", "Warm"].includes(item.quality)).length, "metrics-qualified-leads"],
    ["Needs reply", demoEnquiries.filter((item) => item.status === "Needs reply").length, "metrics-needs-reply"],
    ["High urgency", demoEnquiries.filter((item) => item.urgency === "High").length, "metrics-high-urgency"],
  ] as const;

  return (
    <main data-testid="workspace-page" className="mx-auto max-w-6xl px-5 py-12">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div><p className="text-sm font-bold uppercase tracking-widest text-teal-700">Demo workspace</p><h1 className="mt-2 text-4xl font-black">Today’s enquiries</h1></div>
        <Link data-testid="new-enquiry-link" href="/enquiries/new" className="rounded-lg bg-teal-800 px-5 py-3 font-bold text-white hover:bg-teal-700">Create enquiry</Link>
      </div>

      <section className="mt-10 rounded-2xl border border-stone-200 bg-white p-6">
        <p className="text-sm text-stone-500">Demo business profile</p>
        <h2 className="mt-1 text-xl font-bold">{demoBusiness.name}</h2>
        <p className="mt-1 text-stone-600">{demoBusiness.service} · {demoBusiness.tone} reply tone</p>
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Enquiry metrics">
        {metrics.map(([label, value, testId]) => (
          <article key={label} data-testid={testId} className="rounded-2xl bg-teal-950 p-6 text-white">
            <p className="text-sm text-teal-100">{label}</p><p className="mt-3 text-4xl font-black">{value}</p>
          </article>
        ))}
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Recent enquiries</h2>
        {demoEnquiries.length ? (
          <div className="mt-4 overflow-x-auto rounded-2xl border border-stone-200 bg-white">
            <table data-testid="recent-enquiries-table" className="w-full min-w-[700px] text-left">
              <thead className="bg-stone-100 text-sm text-stone-600"><tr>{["Customer", "Channel", "Intent", "Lead", "Urgency", "Status"].map((h) => <th key={h} className="px-5 py-4 font-semibold">{h}</th>)}</tr></thead>
              <tbody>{demoEnquiries.map((item) => <tr key={item.name} className="border-t border-stone-100">{Object.values(item).map((value) => <td key={value} className="px-5 py-4">{value}</td>)}</tr>)}</tbody>
            </table>
          </div>
        ) : (
          <div className="mt-4 rounded-2xl border border-dashed border-stone-300 p-10 text-center"><p>No enquiries yet.</p><Link href="/enquiries/new" className="mt-3 inline-block font-bold text-teal-700">Create the first enquiry</Link></div>
        )}
      </section>
    </main>
  );
}
