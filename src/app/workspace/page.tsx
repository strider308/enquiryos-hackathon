"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { demoBusiness, demoEnquiries, enquiryStatuses } from "@/lib/enquiry/demoData";
import { loadEnquiries, resetEnquiries, saveEnquiries } from "@/lib/enquiry/store";
import type { DemoEnquiry, EnquiryStatus } from "@/lib/enquiry/types";

const badge: Record<EnquiryStatus, string> = {
  New: "bg-blue-100 text-blue-800",
  Drafted: "bg-violet-100 text-violet-800",
  Qualified: "bg-emerald-100 text-emerald-800",
  "Needs Human": "bg-amber-100 text-amber-900",
  Closed: "bg-stone-200 text-stone-700",
  Spam: "bg-red-100 text-red-800",
};

export default function WorkspacePage() {
  const [enquiries, setEnquiries] = useState<DemoEnquiry[]>(demoEnquiries);

  useEffect(() => setEnquiries(loadEnquiries()), []);

  function changeStatus(id: string, status: EnquiryStatus) {
    const updated = enquiries.map((item) => item.id === id ? { ...item, status } : item);
    setEnquiries(updated);
    saveEnquiries(updated);
  }

  const metrics = [
    ["Total enquiries", enquiries.length, "metrics-total-enquiries"],
    ["Qualified leads", enquiries.filter((item) => item.status === "Qualified").length, "metrics-qualified-leads"],
    ["Needs reply", enquiries.filter((item) => ["New", "Drafted"].includes(item.status)).length, "metrics-needs-reply"],
    ["High urgency", enquiries.filter((item) => item.urgency === "High" && item.status !== "Closed" && item.status !== "Spam").length, "metrics-high-urgency"],
  ] as const;

  return (
    <main data-testid="workspace-page" className="mx-auto max-w-6xl px-5 py-12">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div><p className="text-sm font-bold uppercase tracking-widest text-teal-700">Demo workspace</p><h1 className="mt-2 text-4xl font-black">Today&apos;s enquiries</h1></div>
        <div className="flex gap-3">
          <button type="button" onClick={() => setEnquiries(resetEnquiries())} className="rounded-lg border border-stone-300 px-4 py-3 font-semibold hover:bg-white">Reset demo</button>
          <Link data-testid="new-enquiry-link" href="/enquiries/new" className="rounded-lg bg-teal-800 px-5 py-3 font-bold text-white hover:bg-teal-700">Create enquiry</Link>
        </div>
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
        {enquiries.length ? (
          <div className="mt-4 overflow-x-auto rounded-2xl border border-stone-200 bg-white">
            <table data-testid="recent-enquiries-table" className="w-full min-w-[800px] text-left">
              <thead className="bg-stone-100 text-sm text-stone-600"><tr>{["Customer", "Channel", "Intent", "Lead", "Urgency", "Status"].map((heading) => <th key={heading} className="px-5 py-4 font-semibold">{heading}</th>)}</tr></thead>
              <tbody>{enquiries.map((item) => (
                <tr key={item.id} className="border-t border-stone-100">
                  <td className="px-5 py-4 font-semibold">{item.name}</td>
                  <td className="px-5 py-4">{item.channel}</td>
                  <td className="px-5 py-4 capitalize">{item.intent.replace("_", " ")}</td>
                  <td className="px-5 py-4 capitalize">{item.quality}</td>
                  <td className="px-5 py-4">{item.urgency}</td>
                  <td className="px-5 py-4">
                    <span className={`mr-2 inline-block rounded-full px-2 py-1 text-xs font-bold ${badge[item.status]}`}>{item.status}</span>
                    <select data-testid="status-select" aria-label={`Status for ${item.name}`} value={item.status} onChange={(event) => changeStatus(item.id, event.target.value as EnquiryStatus)} className="rounded-md border border-stone-300 bg-white px-2 py-2 text-sm">
                      {enquiryStatuses.map((status) => <option key={status} data-testid={status === "Qualified" ? "status-qualified-option" : undefined}>{status}</option>)}
                    </select>
                  </td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : (
          <div className="mt-4 rounded-2xl border border-dashed border-stone-300 p-10 text-center"><p>No enquiries yet.</p><Link href="/enquiries/new" className="mt-3 inline-block font-bold text-teal-700">Create the first enquiry</Link></div>
        )}
      </section>
    </main>
  );
}
