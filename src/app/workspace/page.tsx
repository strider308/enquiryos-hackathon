"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { approvalQueueLabels, groupApprovalQueues } from "@/lib/enquiry/approvalCockpit";
import { scoreMissedLeads } from "@/lib/enquiry/auditScoring";
import { businessTemplates } from "@/lib/enquiry/businessTemplates";
import { buildCustomBusiness, loadCustomBusiness, saveCustomBusiness, type CustomBusinessFields } from "@/lib/enquiry/customBusinessProfile";
import { demoEnquiries, demoLearningEvents, enquiryStatuses } from "@/lib/enquiry/demoData";
import { buildFollowUpTimeline } from "@/lib/enquiry/followUpTimeline";
import { createLearningEvent } from "@/lib/enquiry/learningEvents";
import { scoreReplyQuality } from "@/lib/enquiry/replyQuality";
import { loadEnquiries, loadLearningEvents, resetEnquiries, saveEnquiries, saveLearningEvents } from "@/lib/enquiry/store";
import type { Business, BusinessTemplateId, DemoEnquiry, EnquiryStatus, LearningEvent, Outcome } from "@/lib/enquiry/types";

const badge: Record<EnquiryStatus, string> = {
  New: "bg-blue-100 text-blue-800",
  Drafted: "bg-violet-100 text-violet-800",
  Qualified: "bg-emerald-100 text-emerald-800",
  "Needs Human": "bg-amber-100 text-amber-900",
  Closed: "bg-stone-200 text-stone-700",
  Spam: "bg-red-100 text-red-800",
};

const workflowSteps = [
  ["configure", "Configure business", "Select or customize a business template.", "Adapts missing-info checks, reply style, follow-ups, and audit scoring.", "Template switching and profile save."],
  ["classify", "Classify", "Review intent, urgency, and matched rules.", "Turns messy text into structured workflow state.", "Classification and rationale UI."],
  ["draft", "Draft", "Review the proposed response.", "Generates a deterministic reply draft.", "Draft reply panel."],
  ["edit", "Edit", "Add business context or corrections.", "Keeps the owner in control of the final wording.", "Owner edit field."],
  ["approve", "Approve", "Approve the reply before it is ready.", "Records approval locally; nothing is auto-sent.", "Approved reply visibility."],
  ["learn", "Learn", "Review what changed after approval.", "Creates a learning event and updates business memory.", "Learning log visibility."],
  ["follow-up", "Follow up", "Act on the recommended next step.", "Recommends timing and next action.", "Follow-up timeline."],
  ["audit", "Audit", "Review lead leakage and recommended fixes.", "Finds unanswered, delayed, and missing-info enquiries.", "Audit evidence."],
] as const;

const judgeSteps = [
  "Configure a business template.",
  "Open a high-intent enquiry.",
  "Review classification and matched rules.",
  "Review risk flags and owner review policy.",
  "Edit and approve the draft reply.",
  "See learning event and business memory update.",
  "Check approval cockpit and follow-up timeline.",
  "Check missed-lead audit.",
  "Open Loop Evidence Center.",
];

function fieldsFromBusiness(business: Business): CustomBusinessFields {
  return {
    name: business.name,
    category: business.type,
    services: business.services.join(", "),
    pricingStyle: business.pricingStyle,
    bookingStyle: business.bookingMethod,
    tone: business.tone,
    preferredCTA: business.preferredCTA,
    followUpTiming: business.followUpTiming,
    riskPolicy: business.riskPolicy,
  };
}

export default function WorkspacePage() {
  const [enquiries, setEnquiries] = useState<DemoEnquiry[]>(demoEnquiries);
  const [learningEvents, setLearningEvents] = useState<LearningEvent[]>(demoLearningEvents);
  const [selectedId, setSelectedId] = useState(demoEnquiries[0].id);
  const [activeTemplate, setActiveTemplate] = useState<BusinessTemplateId>("appointment");
  const [activeBusiness, setActiveBusiness] = useState<Business>(businessTemplates.appointment.business);
  const [customFields, setCustomFields] = useState<CustomBusinessFields>(() => fieldsFromBusiness(businessTemplates.appointment.business));
  const [demoStarted, setDemoStarted] = useState(false);

  useEffect(() => {
    const saved = loadCustomBusiness();
    if (saved && businessTemplates[saved.templateId]) {
      const pack = businessTemplates[saved.templateId];
      setActiveTemplate(saved.templateId);
      setActiveBusiness(saved.business);
      setCustomFields(fieldsFromBusiness(saved.business));
      setEnquiries(loadEnquiries(pack.enquiries, saved.business.id));
      setLearningEvents(loadLearningEvents([pack.learningEvent], saved.business.id));
      return;
    }
    setEnquiries(loadEnquiries());
    setLearningEvents(loadLearningEvents());
  }, []);

  const selected = enquiries.find((item) => item.id === selectedId) ?? enquiries[0];
  const activePack = businessTemplates[activeTemplate];
  const audit = useMemo(() => scoreMissedLeads(enquiries, activeBusiness.id), [enquiries, activeBusiness.id]);
  const queues = useMemo(() => groupApprovalQueues(enquiries), [enquiries]);
  const replyQuality = useMemo(() => selected ? scoreReplyQuality(selected) : null, [selected]);
  const timeline = useMemo(() => selected ? buildFollowUpTimeline(selected) : [], [selected]);
  const metrics = [
    ["Total enquiries", enquiries.length, "metrics-total-enquiries"],
    ["Qualified leads", enquiries.filter((item) => item.status === "Qualified").length, "metrics-qualified-leads"],
    ["Needs reply", enquiries.filter((item) => ["New", "Drafted"].includes(item.status)).length, "metrics-needs-reply"],
    ["High urgency", enquiries.filter((item) => item.urgency === "High" && !["Closed", "Spam"].includes(item.status)).length, "metrics-high-urgency"],
  ] as const;

  function updateEnquiry(id: string, change: Partial<DemoEnquiry>) {
    const updated = enquiries.map((item) => item.id === id ? { ...item, ...change } : item);
    setEnquiries(updated);
    saveEnquiries(updated, activeBusiness.id);
  }

  function approveReply() {
    if (!selected) return;
    const approvedReply = selected.ownerEdit.trim() || selected.draftReply;
    const event = createLearningEvent(selected, approvedReply);
    updateEnquiry(selected.id, { approvedReply, ownerEdit: approvedReply, status: "Qualified" });
    if (event) {
      const updatedEvents = [event, ...learningEvents];
      setLearningEvents(updatedEvents);
      saveLearningEvents(updatedEvents, activeBusiness.id);
    }
  }

  function resetDemo() {
    const learningDefaults = [activePack.learningEvent];
    const reset = resetEnquiries(activePack.enquiries, learningDefaults, activePack.business.id);
    setActiveBusiness(activePack.business);
    setCustomFields(fieldsFromBusiness(activePack.business));
    setEnquiries(reset);
    setLearningEvents(learningDefaults);
    setSelectedId(reset[0].id);
  }

  function selectTemplate(id: BusinessTemplateId) {
    const pack = businessTemplates[id];
    const nextEnquiries = loadEnquiries(pack.enquiries, pack.business.id);
    setActiveTemplate(id);
    setActiveBusiness(pack.business);
    setCustomFields(fieldsFromBusiness(pack.business));
    setEnquiries(nextEnquiries);
    setLearningEvents(loadLearningEvents([pack.learningEvent], pack.business.id));
    setSelectedId(nextEnquiries[0].id);
  }

  function saveProfile() {
    const business = buildCustomBusiness(activePack, customFields);
    const nextEnquiries = enquiries.map((item) => ({ ...item, businessId: business.id }));
    const nextEvents = learningEvents.map((item) => ({ ...item, businessId: business.id }));
    setActiveBusiness(business);
    setEnquiries(nextEnquiries);
    setLearningEvents(nextEvents);
    saveCustomBusiness(activeTemplate, business);
    saveEnquiries(nextEnquiries, business.id);
    saveLearningEvents(nextEvents, business.id);
  }

  function updateField<K extends keyof CustomBusinessFields>(field: K, value: CustomBusinessFields[K]) {
    setCustomFields((current) => ({ ...current, [field]: value }));
  }

  return (
    <main data-testid="workspace-page" className="mx-auto max-w-6xl px-5 py-12">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div><p className="text-sm font-bold uppercase tracking-widest text-teal-700">Demo command center</p><h1 className="mt-2 text-4xl font-black">Enquiry operating system</h1><p className="mt-2 text-stone-600">Classify → draft → edit → approve → learn</p></div>
        <div className="flex gap-3">
          <button type="button" onClick={resetDemo} className="rounded-lg border border-stone-300 px-4 py-3 font-semibold hover:bg-white">Reset demo</button>
          <Link data-testid="new-enquiry-link" href="/enquiries/new" className="rounded-lg bg-teal-800 px-5 py-3 font-bold text-white hover:bg-teal-700">Create enquiry</Link>
        </div>
      </div>

      <section data-testid="business-template-builder" className="mt-10 rounded-2xl border border-stone-200 bg-white p-6">
        <h2 className="text-2xl font-bold">Configure EnquiryOS for any small business</h2>
        <p data-testid="customizable-scope-note" className="mt-2 text-stone-600">Start from a template, then customize the workflow.</p>
        <div data-testid="business-template-selector" className="mt-5 flex flex-wrap gap-2" aria-label="Choose business template">
          {(Object.keys(businessTemplates) as BusinessTemplateId[]).map((id) => <button key={id} data-testid={`template-option-${id}`} type="button" onClick={() => selectTemplate(id)} className={`rounded-full px-4 py-2 text-sm font-bold ${activeTemplate === id ? "bg-teal-800 text-white" : "bg-stone-100 text-stone-700"}`}>{businessTemplates[id].label}</button>)}
        </div>
        <p data-testid="active-business-template-label" className="mt-5 text-sm font-bold uppercase tracking-widest text-teal-700">Active business template: {activeBusiness.name} · {activePack.label}</p>
        <p className="mt-1 text-sm text-stone-500">Examples: {activePack.examples.join(", ")}</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <label className="text-sm font-semibold">Business name<input data-testid="custom-business-name-input" value={customFields.name} onChange={(event) => updateField("name", event.target.value)} className="mt-1 block w-full rounded-lg border border-stone-300 p-3 font-normal" /></label>
          <label className="text-sm font-semibold">Business category<input data-testid="custom-business-category-input" value={customFields.category} onChange={(event) => updateField("category", event.target.value)} className="mt-1 block w-full rounded-lg border border-stone-300 p-3 font-normal" /></label>
          <label className="text-sm font-semibold">Services / products<input data-testid="custom-services-input" value={customFields.services} onChange={(event) => updateField("services", event.target.value)} className="mt-1 block w-full rounded-lg border border-stone-300 p-3 font-normal" /></label>
          <label className="text-sm font-semibold">Pricing style<input data-testid="custom-pricing-style-input" value={customFields.pricingStyle} onChange={(event) => updateField("pricingStyle", event.target.value)} className="mt-1 block w-full rounded-lg border border-stone-300 p-3 font-normal" /></label>
          <label className="text-sm font-semibold">Booking style<input data-testid="custom-booking-style-input" value={customFields.bookingStyle} onChange={(event) => updateField("bookingStyle", event.target.value)} className="mt-1 block w-full rounded-lg border border-stone-300 p-3 font-normal" /></label>
          <label className="text-sm font-semibold">Preferred tone<select data-testid="custom-tone-select" value={customFields.tone} onChange={(event) => updateField("tone", event.target.value as Business["tone"])} className="mt-1 block w-full rounded-lg border border-stone-300 bg-white p-3 font-normal"><option value="friendly">Friendly</option><option value="professional">Professional</option></select></label>
          <label className="text-sm font-semibold">Preferred CTA<input data-testid="custom-cta-input" value={customFields.preferredCTA} onChange={(event) => updateField("preferredCTA", event.target.value)} className="mt-1 block w-full rounded-lg border border-stone-300 p-3 font-normal" /></label>
          <label className="text-sm font-semibold">Follow-up timing<input value={customFields.followUpTiming} onChange={(event) => updateField("followUpTiming", event.target.value)} className="mt-1 block w-full rounded-lg border border-stone-300 p-3 font-normal" /></label>
          <label className="text-sm font-semibold md:col-span-2">Owner review policy<input value={customFields.riskPolicy} onChange={(event) => updateField("riskPolicy", event.target.value)} className="mt-1 block w-full rounded-lg border border-stone-300 p-3 font-normal" /></label>
        </div>
        <button data-testid="save-business-template-button" type="button" onClick={saveProfile} className="mt-5 rounded-lg bg-teal-800 px-5 py-3 font-bold text-white">Save customized profile</button>
        <p data-testid="business-scope-note" className="mt-5 rounded-xl bg-teal-50 p-4 text-sm font-semibold text-teal-950">EnquiryOS is template-driven: the same configure → classify → draft → edit → approve → learn loop can be customized for many enquiry-heavy small businesses.</p>
        <p className="mt-1 text-stone-600">{activeBusiness.type} · {activeBusiness.tone} tone · {activeBusiness.bookingMethod}</p>
      </section>

      <section data-testid="workflow-architecture-map" className="mt-12">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-700">Build the loop</p>
        <h2 className="mt-1 text-2xl font-bold">Workflow architecture</h2>
        <p className="mt-2 text-stone-600">Configure business → classify → draft → edit → approve → learn → follow up → audit</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {workflowSteps.map(([id, title, owner, system, proof], index) => (
            <article key={id} data-testid={`workflow-step-${id}`} className="rounded-2xl border border-stone-200 bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-teal-700">Step {index + 1}</p>
              <h3 className="mt-2 font-bold">{title}</h3>
              <p className="mt-3 text-sm"><strong>Owner:</strong> {owner}</p>
              <p className="mt-2 text-sm"><strong>EnquiryOS:</strong> {system}</p>
              <p data-testid="workflow-testsprite-proof" className="mt-2 text-sm text-stone-600"><strong>TestSprite:</strong> {proof}</p>
            </article>
          ))}
        </div>
      </section>

      <section data-testid="judge-demo-path" className="mt-12 rounded-2xl bg-teal-950 p-7 text-white">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-sm font-bold uppercase tracking-widest text-amber-300">Judge guide</p><h2 className="mt-1 text-2xl font-bold">90-second judge demo path</h2></div>
          <button data-testid="judge-demo-start" type="button" onClick={() => setDemoStarted(true)} className="rounded-lg bg-white px-5 py-3 font-bold text-teal-950">Start demo path</button>
        </div>
        <p data-testid="judge-demo-progress" className="mt-4 font-semibold">{demoStarted ? "Demo path started: 9 steps" : "Demo path ready: 9 steps"}</p>
        <ol className="mt-5 grid gap-3 md:grid-cols-3">{judgeSteps.map((step, index) => <li data-testid="judge-demo-step" key={step} className="rounded-xl bg-white/10 p-4 text-sm"><strong>{index + 1}.</strong> {step}</li>)}</ol>
        <Link data-testid="judge-demo-loop-link" href="/loop" className="mt-5 inline-block font-bold text-amber-300 underline underline-offset-4">Open Loop Evidence Center</Link>
      </section>

      <section data-testid="why-not-chatbot-section" className="mt-12">
        <h2 className="text-2xl font-bold">Why this is not just a chatbot</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <article data-testid="usp-workflow-point" className="rounded-2xl border border-stone-200 bg-white p-5"><h3 className="font-bold">Workflow</h3><p className="mt-2 text-stone-600">Chatbots generate text. EnquiryOS creates an owner-approved workflow from intake to outcome.</p></article>
          <article data-testid="usp-learning-point" className="rounded-2xl border border-stone-200 bg-white p-5"><h3 className="font-bold">Learning</h3><p className="mt-2 text-stone-600">Owner edits become visible learning events and reusable business memory.</p></article>
          <article data-testid="usp-trust-point" className="rounded-2xl border border-stone-200 bg-white p-5"><h3 className="font-bold">Trust</h3><p className="mt-2 text-stone-600">Risk review and owner approval remain visible before any reply is considered ready.</p></article>
          <article data-testid="usp-audit-point" className="rounded-2xl border border-stone-200 bg-white p-5"><h3 className="font-bold">Audit</h3><p className="mt-2 text-stone-600">Missed-lead audits expose unanswered, delayed, and missing-information enquiries.</p></article>
        </div>
      </section>

      <section data-testid="performance-safety-evidence" className="mt-12 rounded-2xl bg-amber-100 p-7">
        <h2 className="text-2xl font-bold">Performance and safety evidence</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          <p data-testid="evidence-deterministic-logic" className="rounded-xl bg-white p-4 font-semibold">Deterministic local demo logic</p>
          <p data-testid="evidence-no-external-ai" className="rounded-xl bg-white p-4 font-semibold">No external AI calls</p>
          <p className="rounded-xl bg-white p-4 font-semibold">No real customer data required</p>
          <p data-testid="evidence-owner-approval" className="rounded-xl bg-white p-4 font-semibold">Owner approval before send; demo sends nothing externally</p>
          <p data-testid="evidence-risk-flags" className="rounded-xl bg-white p-4 font-semibold">Risk flags cover sensitive, complaint, medical, and high-promise language</p>
          <p data-testid="evidence-live-testsprite" className="rounded-xl bg-white p-4 font-semibold">TestSprite verifies live app behavior</p>
        </div>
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
        <div className="mt-4 overflow-x-auto rounded-2xl border border-stone-200 bg-white">
          <table data-testid="recent-enquiries-table" className="w-full min-w-[800px] text-left">
            <thead className="bg-stone-100 text-sm text-stone-600"><tr>{["Customer", "Channel", "Intent", "Lead", "Urgency", "Status"].map((heading) => <th key={heading} className="px-5 py-4 font-semibold">{heading}</th>)}</tr></thead>
            <tbody>{enquiries.map((item) => (
              <tr key={item.id} className="border-t border-stone-100">
                <td className="px-5 py-4 font-semibold">{item.name}</td><td className="px-5 py-4">{item.channel}</td>
                <td className="px-5 py-4 capitalize">{item.intent.replace("_", " ")}</td><td className="px-5 py-4 capitalize">{item.quality}</td><td className="px-5 py-4">{item.urgency}</td>
                <td className="px-5 py-4">
                  <span className={`mr-2 inline-block rounded-full px-2 py-1 text-xs font-bold ${badge[item.status]}`}>{item.status}</span>
                  <select data-testid="status-select" aria-label={`Status for ${item.name}`} value={item.status} onChange={(event) => updateEnquiry(item.id, { status: event.target.value as EnquiryStatus })} className="rounded-md border border-stone-300 bg-white px-2 py-2 text-sm">
                    {enquiryStatuses.map((status) => <option key={status} data-testid={status === "Qualified" ? "status-qualified-option" : undefined}>{status}</option>)}
                  </select>
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </section>

      <section data-testid="owner-approval-cockpit" className="mt-12">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-700">Owner approval cockpit</p>
        <h2 className="mt-1 text-2xl font-bold">What needs a human decision</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {(Object.keys(approvalQueueLabels) as Array<keyof typeof approvalQueueLabels>).map((key) => {
            const items = queues[key];
            const testIds = {
              readyReview: "approval-queue-ready-review",
              riskReview: "approval-queue-risk-review",
              missingInfo: "approval-queue-missing-info",
              readySend: "approval-queue-ready-send",
              followUpDue: "approval-queue-follow-up-due",
              approvedToday: "approval-queue-approved-today",
            };
            return <article key={key} data-testid={testIds[key]} className="rounded-2xl border border-stone-200 bg-white p-5"><div className="flex items-center justify-between gap-3"><h3 className="font-bold">{approvalQueueLabels[key]}</h3><span className="rounded-full bg-teal-100 px-3 py-1 font-black text-teal-900">{items.length}</span></div><div className="mt-4 space-y-2">{items.slice(0, 2).map((item) => <button data-testid="approval-cockpit-item" key={item.id} type="button" onClick={() => setSelectedId(item.id)} className="block w-full rounded-lg bg-stone-100 p-3 text-left text-sm"><strong>{item.name}</strong><span className="block text-stone-600">{item.intent.replace("_", " ")} · {item.status}</span></button>)}{items.length === 0 && <p className="text-sm text-stone-500">No items in this queue.</p>}</div></article>;
          })}
        </div>
      </section>

      <section data-testid="enquiry-inbox-section" className="mt-12">
        <div><p className="text-sm font-bold uppercase tracking-widest text-teal-700">Workflow moat</p><h2 className="mt-1 text-2xl font-bold">Enquiry inbox</h2></div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {enquiries.map((item) => (
            <article data-testid="enquiry-row" key={item.id} className={`rounded-2xl border bg-white p-5 ${selected?.id === item.id ? "border-teal-700 ring-1 ring-teal-700" : "border-stone-200"}`}>
              <div className="flex items-start justify-between gap-4"><div><h3 className="font-bold">{item.name}</h3><p className="mt-1 text-sm text-stone-600">{item.channel} · {item.intent.replace("_", " ")} · {item.urgency}</p></div><span className={`rounded-full px-2 py-1 text-xs font-bold ${badge[item.status]}`}>{item.status}</span></div>
              <p className="mt-4 text-sm">Estimated value: <strong>₹{item.estimatedValue.toLocaleString("en-IN")}</strong></p>
              {item.riskFlags.length > 0 && <div data-testid="enquiry-risk-badge" className="mt-3 inline-block rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-800">{item.riskFlags.length} risk flag{item.riskFlags.length > 1 ? "s" : ""}</div>}
              <button data-testid="open-enquiry-detail-button" type="button" onClick={() => setSelectedId(item.id)} className="mt-4 block rounded-lg border border-teal-700 px-4 py-2 font-bold text-teal-800">Open detail</button>
            </article>
          ))}
        </div>
      </section>

      {selected && <section data-testid="enquiry-detail-panel" className="mt-12 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-sm font-bold uppercase tracking-widest text-teal-700">Selected enquiry</p><h2 className="mt-1 text-3xl font-black">{selected.name}</h2></div><span className={`rounded-full px-3 py-1 text-sm font-bold ${badge[selected.status]}`}>{selected.status}</span></div>

        <div className="mt-7 grid gap-5 lg:grid-cols-2">
          <article data-testid="original-message-panel" className="rounded-xl bg-stone-100 p-5"><h3 className="font-bold">Original message</h3><p className="mt-3 leading-7">{selected.message}</p></article>
          <article data-testid="classification-rationale" className="rounded-xl bg-amber-100 p-5"><h3 className="font-bold">Classification rationale</h3><p className="mt-3 capitalize">{selected.intent.replace("_", " ")} intent · {selected.quality} lead · {selected.urgency} urgency</p><ul data-testid="matched-rules-list" className="mt-3 list-disc space-y-1 pl-5">{selected.matchedRules.map((rule) => <li key={rule}>{rule}</li>)}</ul></article>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <article className="rounded-xl border border-stone-200 p-5"><h3 className="font-bold">Risk and trust review</h3><div data-testid="risk-flags-list" className="mt-3 space-y-2">{selected.riskFlags.length ? selected.riskFlags.map((flag) => <p key={flag.id} className="rounded-lg bg-red-50 p-3 text-sm text-red-900"><strong>{flag.label}:</strong> {flag.reason}</p>) : <p className="text-stone-600">No risk flags detected.</p>}</div>{selected.riskFlags.length > 0 && <p data-testid="owner-review-required" className="mt-3 font-bold text-red-800">Owner review required before approval. Nothing is auto-sent.</p>}</article>
          <article data-testid="follow-up-recommendation" className="rounded-xl border border-stone-200 p-5"><h3 className="font-bold">Follow-up recommendation</h3><p className="mt-3 leading-7">{selected.followUpRecommendation}</p></article>
        </div>

        <article data-testid="draft-reply-panel" className="mt-5 rounded-xl bg-teal-950 p-5 text-white"><h3 className="font-bold">Deterministic draft reply</h3><p className="mt-3 leading-7 text-teal-50">{selected.draftReply}</p><p className="mt-3 text-xs text-teal-200">Demo only · owner approval required · no external message is sent</p></article>

        {replyQuality && <article className="mt-5 rounded-xl border border-stone-200 p-5"><div className="flex items-end justify-between gap-4"><div><h3 className="font-bold">Reply quality</h3><p className="mt-1 text-sm text-stone-600">Deterministic checks before owner approval</p></div><p data-testid="reply-quality-score" className="text-3xl font-black text-teal-800">{replyQuality.score}/100</p></div><ul className="mt-4 grid gap-2 md:grid-cols-2">{replyQuality.reasons.map((reason) => <li data-testid="reply-quality-reason" key={reason} className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">✓ {reason}</li>)}</ul></article>}

        <label className="mt-5 block font-bold">Owner edit<textarea data-testid="owner-edit-textarea" value={selected.ownerEdit} onChange={(event) => updateEnquiry(selected.id, { ownerEdit: event.target.value })} className="mt-2 min-h-36 w-full rounded-xl border border-stone-300 p-4 font-normal" /></label>
        <div className="mt-4 flex flex-wrap gap-3">
          <button data-testid="approve-reply-button" type="button" onClick={approveReply} className="rounded-lg bg-teal-800 px-5 py-3 font-bold text-white">Approve reply</button>
          <label className="font-semibold">Outcome<select data-testid="outcome-select" value={selected.outcome} onChange={(event) => updateEnquiry(selected.id, { outcome: event.target.value as Outcome })} className="ml-2 rounded-lg border border-stone-300 bg-white px-3 py-3">{["Pending", "Booked", "Won", "Lost", "No response"].map((outcome) => <option key={outcome}>{outcome}</option>)}</select></label>
        </div>
        {selected.approvedReply && <article data-testid="approved-reply-panel" className="mt-5 rounded-xl bg-emerald-100 p-5 text-emerald-950"><h3 className="font-bold">Approved reply</h3><p className="mt-3 leading-7">{selected.approvedReply}</p><p className="mt-3 text-sm font-semibold">Approval recorded locally. No message was sent.</p></article>}

        <article data-testid="follow-up-timeline" className="mt-5 rounded-xl bg-stone-100 p-5"><h3 className="font-bold">Follow-up timeline</h3><ol className="mt-4 grid gap-3 md:grid-cols-2">{timeline.map((event) => <li data-testid="timeline-event" key={event.label} className="rounded-lg bg-white p-4"><div className="flex items-center gap-2"><span className={`h-3 w-3 rounded-full ${event.complete ? "bg-emerald-600" : "bg-amber-500"}`} aria-hidden="true" /><strong>{event.label}</strong></div><p className="mt-2 text-sm text-stone-600">{event.detail}</p></li>)}</ol></article>
      </section>}

      <section data-testid="learning-log-section" className="mt-12">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-700">Data moat</p><h2 className="mt-1 text-2xl font-bold">Learning log</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">{learningEvents.map((event) => <article data-testid="learning-event-card" key={event.id} className="rounded-2xl border border-stone-200 bg-white p-5"><p data-testid="learned-pattern" className="font-bold text-teal-800">{event.pattern}</p><div className="mt-4 grid gap-3 text-sm"><p data-testid="learning-before-text"><strong>Before:</strong> {event.beforeText}</p><p data-testid="learning-after-text"><strong>After:</strong> {event.afterText}</p></div><p className="mt-3 text-sm text-stone-600">{event.impact}</p></article>)}</div>
      </section>

      <section data-testid="business-memory-panel" className="mt-12 rounded-2xl bg-amber-100 p-7">
        <p className="text-sm font-bold uppercase tracking-widest text-amber-900">Business memory</p><h2 className="mt-1 text-2xl font-bold">What EnquiryOS has learned</h2>
        <dl className="mt-5 grid gap-4 md:grid-cols-2">
          <div data-testid="business-memory-tone"><dt className="text-sm text-stone-600">Preferred tone</dt><dd className="font-bold capitalize">{activeBusiness.tone}</dd></div>
          <div data-testid="business-memory-pricing-style"><dt className="text-sm text-stone-600">Pricing style</dt><dd className="font-bold">{activeBusiness.pricingStyle}</dd></div>
          <div data-testid="business-memory-cta"><dt className="text-sm text-stone-600">Preferred CTA</dt><dd className="font-bold">{activeBusiness.preferredCTA}</dd></div>
          <div data-testid="business-memory-follow-up-style"><dt className="text-sm text-stone-600">Follow-up style</dt><dd className="font-bold">{activeBusiness.followUpTiming}</dd></div>
          <div><dt className="text-sm text-stone-600">Repeated objections</dt><dd className="font-bold">Price clarity and available booking slots</dd></div>
          <div data-testid="business-memory-best-pattern"><dt className="text-sm text-stone-600">Best-performing reply pattern</dt><dd className="font-bold">{learningEvents[0]?.pattern ?? "No owner edits learned yet"}</dd></div>
        </dl>
      </section>

      <section data-testid="moat-evidence-dashboard" className="mt-12">
        <h2 className="text-2xl font-bold">Moat evidence dashboard</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <article data-testid="workflow-moat-card" className="rounded-2xl bg-teal-950 p-5 text-white"><p className="text-sm text-teal-200">Workflow moat</p><p className="mt-2 text-3xl font-black">{new Set(enquiries.map((item) => item.status)).size}</p><p className="mt-2 text-sm">active lifecycle stages</p></article>
          <article data-testid="data-moat-card" className="rounded-2xl bg-blue-950 p-5 text-white"><p className="text-sm text-blue-200">Data moat</p><p className="mt-2 text-3xl font-black">{learningEvents.length}</p><p className="mt-2 text-sm">owner-approved learning events</p></article>
          <article data-testid="trust-moat-card" className="rounded-2xl bg-red-950 p-5 text-white"><p className="text-sm text-red-200">Trust moat</p><p className="mt-2 text-3xl font-black">{enquiries.filter((item) => item.riskFlags.length).length}</p><p className="mt-2 text-sm">enquiries requiring risk review</p></article>
          <article data-testid="distribution-moat-card" className="rounded-2xl bg-amber-900 p-5 text-white"><p className="text-sm text-amber-100">Distribution moat</p><p className="mt-2 text-3xl font-black">{audit.findings.length}</p><p className="mt-2 text-sm">lead-leakage opportunities found</p></article>
        </div>
      </section>

      <section data-testid="missed-lead-audit-section" className="mt-12 rounded-2xl border border-stone-200 bg-white p-7">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-bold uppercase tracking-widest text-teal-700">Distribution moat</p><h2 className="mt-1 text-2xl font-bold">Missed-lead audit</h2></div><div data-testid="audit-score" className="text-right"><p className="text-sm text-stone-600">Demo audit score</p><p className="text-4xl font-black">{audit.score}/100</p></div></div>
        <div className="mt-5 grid gap-4 sm:grid-cols-3"><p data-testid="unanswered-high-intent-count" className="rounded-xl bg-stone-100 p-4"><strong>{audit.unansweredHighIntent}</strong><br />unanswered high-intent</p><p data-testid="overdue-follow-up-count" className="rounded-xl bg-stone-100 p-4"><strong>{audit.overdueFollowUps}</strong><br />overdue follow-ups</p><p className="rounded-xl bg-stone-100 p-4"><strong>{audit.averageResponseDelay} min</strong><br />average response delay</p></div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">{audit.findings.map((finding) => <article data-testid="audit-finding-card" key={finding.id} className="rounded-xl border border-stone-200 p-5"><p className="font-bold capitalize">{finding.type.replaceAll("_", " ")}</p><p className="mt-2 text-stone-600">{finding.evidence}</p><p data-testid="audit-recommendation" className="mt-3 font-semibold text-teal-800">{finding.recommendation}</p></article>)}</div>
      </section>
    </main>
  );
}
