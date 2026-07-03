"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { classifyEnquiry } from "@/lib/enquiry/classifier";
import { loadCustomBusiness } from "@/lib/enquiry/customBusinessProfile";
import { demoBusiness } from "@/lib/enquiry/demoData";
import { generateReplyDraft } from "@/lib/enquiry/replyDraft";
import { recommendFollowUp } from "@/lib/enquiry/followUps";
import { detectRiskFlags } from "@/lib/enquiry/riskFlags";
import { addEnquiry } from "@/lib/enquiry/store";
import type { Business, Channel, Classification, EnquiryInput, Urgency } from "@/lib/enquiry/types";

const initial: EnquiryInput = { customerName: "", channel: "" as Channel, message: "", urgency: "" as Urgency, budgetTimeline: "" };

export default function NewEnquiryPage() {
  const [input, setInput] = useState(initial);
  const [errors, setErrors] = useState<string[]>([]);
  const [result, setResult] = useState<{ classification: Classification; reply: string; saved: boolean }>();
  const [business, setBusiness] = useState<Business>(demoBusiness);

  useEffect(() => {
    const saved = loadCustomBusiness();
    if (saved) setBusiness(saved.business);
  }, []);

  function submit(event: FormEvent) {
    event.preventDefault();
    const validation = [
      !input.customerName.trim() && "Customer name is required.",
      !input.channel && "Channel is required.",
      !input.message.trim() && "Message is required.",
      !input.urgency && "Urgency is required.",
    ].filter(Boolean) as string[];
    setErrors(validation);
    if (validation.length) { setResult(undefined); return; }
    const classification = classifyEnquiry(input);
    const reply = generateReplyDraft(input, classification, business);
    const riskFlags = detectRiskFlags(input.message);
    const enquiry = {
      id: crypto.randomUUID(),
      businessId: business.id,
      name: input.customerName.trim(),
      channel: input.channel,
      message: input.message.trim(),
      status: classification.intent === "spam" ? "Spam" as const : riskFlags.length ? "Needs Human" as const : "Drafted" as const,
      intent: classification.intent,
      quality: classification.leadQuality,
      urgency: classification.urgency,
      estimatedValue: classification.leadQuality === "hot" ? 75000 : classification.leadQuality === "warm" ? 35000 : 0,
      createdAt: new Date().toISOString(),
      responseDelayMinutes: 0,
      riskFlags,
      draftReply: reply,
      ownerEdit: reply,
      approvedReply: "",
      followUpRecommendation: "",
      outcome: "Pending" as const,
      matchedRules: [`${classification.intent.replace("_", " ")} keyword rule`, `${classification.urgency} urgency`, `${classification.leadQuality} lead quality`],
    };
    enquiry.followUpRecommendation = recommendFollowUp(enquiry);
    const saved = addEnquiry(enquiry);
    setResult({ classification, reply, saved });
  }

  const field = "mt-2 w-full rounded-lg border border-stone-300 bg-white px-4 py-3 focus:border-teal-700";
  return (
    <main data-testid="new-enquiry-page" className="mx-auto max-w-3xl px-5 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-teal-700">Enquiry intake</p>
      <h1 className="mt-2 text-4xl font-black">Classify a sample enquiry</h1>
      <p className="mt-3 text-stone-600">Use demo information only. Results are generated locally with deterministic rules.</p>

      <form onSubmit={submit} noValidate className="mt-10 space-y-6 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
        {errors.length > 0 && <div data-testid="validation-error" role="alert" className="rounded-lg bg-red-50 p-4 text-red-800"><p className="font-bold">Please fix the following:</p><ul className="mt-2 list-disc pl-5">{errors.map((error) => <li key={error}>{error}</li>)}</ul></div>}
        <label className="block font-semibold">Customer name<input data-testid="customer-name-input" className={field} value={input.customerName} onChange={(e) => setInput({ ...input, customerName: e.target.value })} /></label>
        <label className="block font-semibold">Channel<select data-testid="channel-select" className={field} value={input.channel} onChange={(e) => setInput({ ...input, channel: e.target.value as Channel })}><option value="">Select a channel</option>{["Instagram", "WhatsApp", "Website", "Email", "Phone"].map((v) => <option key={v}>{v}</option>)}</select></label>
        <label className="block font-semibold">Message<textarea data-testid="message-textarea" className={`${field} min-h-36`} value={input.message} onChange={(e) => setInput({ ...input, message: e.target.value })} /></label>
        <label className="block font-semibold">Urgency<select data-testid="urgency-select" className={field} value={input.urgency} onChange={(e) => setInput({ ...input, urgency: e.target.value as Urgency })}><option value="">Select urgency</option>{["Low", "Medium", "High"].map((v) => <option key={v}>{v}</option>)}</select></label>
        <label className="block font-semibold">Budget or timeline <span className="font-normal text-stone-500">(optional)</span><input data-testid="budget-timeline-input" className={field} value={input.budgetTimeline} onChange={(e) => setInput({ ...input, budgetTimeline: e.target.value })} placeholder="e.g. ₹50,000, needed this month" /></label>
        <button data-testid="submit-enquiry-button" className="w-full rounded-lg bg-teal-800 px-5 py-3 font-bold text-white hover:bg-teal-700" type="submit">Classify and draft reply</button>
      </form>

      {result && <div className="mt-8" aria-live="polite">
        <div data-testid="enquiry-success-message" role="status" className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-emerald-100 p-5 text-emerald-950">
          <p className="font-bold">{result.saved ? "Enquiry saved to the demo workspace." : "Enquiry classified, but browser storage is unavailable."}</p>
          <Link data-testid="back-to-workspace-link" href="/workspace" className="rounded-lg bg-emerald-900 px-4 py-2 font-bold text-white">Back to workspace</Link>
        </div>
        <section className="mt-5 grid gap-5 md:grid-cols-2">
        <article data-testid="classification-result" className="rounded-2xl bg-amber-100 p-6"><h2 className="text-xl font-bold">Classification</h2><dl className="mt-4 space-y-3"><div><dt className="text-sm text-stone-600">Intent</dt><dd className="font-bold capitalize">{result.classification.intent.replace("_", " ")}</dd></div><div><dt className="text-sm text-stone-600">Lead quality</dt><dd className="font-bold capitalize">{result.classification.leadQuality}</dd></div><div><dt className="text-sm text-stone-600">Urgency</dt><dd className="font-bold">{result.classification.urgency}</dd></div><div><dt className="text-sm text-stone-600">Next action</dt><dd>{result.classification.suggestedNextAction}</dd></div></dl></article>
        <article data-testid="reply-draft-result" className="rounded-2xl bg-teal-950 p-6 text-white"><h2 className="text-xl font-bold">Reply draft</h2><p className="mt-4 leading-7 text-teal-50">{result.reply}</p></article>
        </section>
      </div>}
    </main>
  );
}
