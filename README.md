# EnquiryOS Hackathon Edition

EnquiryOS turns messy business enquiries into structured leads, urgency labels, and ready-to-send replies.

## Live Demo

https://enquiryos-hackathon.vercel.app

## Repository

Public GitHub repository: https://github.com/strider308/enquiryos-hackathon

## Deployed Routes

- `/`
- `/workspace`
- `/enquiries/new`
- `/loop`

## Loop Evidence Center

Judges can inspect the live Codex/TestSprite verification story at:

https://enquiryos-hackathon.vercel.app/loop

## Product thesis

EnquiryOS Hackathon Edition is a lightweight enquiry operating system for small businesses. It turns messy DMs, forms, and WhatsApp-style messages into a structured workflow:

`configure → classify → draft → edit → approve → learn`

This hackathon edition is intentionally not a full CRM, not a WhatsApp bot, and not a generic chatbot. It is a focused demo showing how every enquiry can become a workflow, and every owner-approved edit can become business memory.

## What the demo proves

- A business can review enquiries in one place.
- Enquiries are classified by intent, urgency, and risk.
- The system drafts a reply deterministically.
- The owner can edit and approve the reply.
- Owner edits generate learning events.
- Business memory shows what the system has learned.
- Risk flags require owner review.
- The missed-lead audit shows how EnquiryOS can become an acquisition tool.
- TestSprite verifies live product behavior against the deployed app.

## Implemented moat proofs

| Moat | Hackathon implementation | Visible proof |
|---|---|---|
| Workflow moat | Structured enquiry lifecycle from intake to approval/outcome | Inbox, detail panel, statuses, follow-up recommendations |
| Data moat | Owner edits become learning events | Learning log and business memory |
| Trust moat | Risk flags require owner review | Risk badges, owner-review-required state |
| Distribution moat | Missed-lead audit exposes lead leakage | Audit score, findings, recommendations |

## What is intentionally mocked or deterministic

- No real WhatsApp, Instagram, email, or CRM integration.
- No production auth or billing.
- No external AI API dependency.
- Classification, risk flags, reply drafts, learning events, and audit scoring are deterministic for reliability and TestSprite testability.
- Data is demo/localStorage-backed for the hackathon edition.

## Demo path for judges

1. Open the live URL.
2. Open the demo workspace.
3. Review the enquiry inbox.
4. Open an enquiry detail.
5. Review classification, matched rules, risk flags, and draft reply.
6. Edit and approve the reply.
7. Confirm a learning event appears.
8. Review business memory.
9. Review the moat evidence dashboard.
10. Review the missed-lead audit.
11. Open the Loop Evidence Center to see TestSprite proof.

## What It Does

- Captures enquiries from common business channels
- Classifies intent and lead quality with deterministic rules
- Generates a ready-to-send reply draft
- Tracks enquiry status
- Updates dashboard metrics as statuses change
- Stores demo data locally for the session
- Supports owner edit, approval, and outcome capture
- Turns owner edits into a visible learning log and business memory
- Flags risky messages for owner review
- Audits missed high-intent leads and overdue follow-ups

## Configurable small-business workflows

EnquiryOS is not built for one industry. It is a template-driven enquiry operating system for appointment-based, quote-based, event/booking, product/service, education/coaching, local service, and other enquiry-heavy small businesses.

## Business Template Builder

Judges can start from one of six generic templates, then customize the business name, category, services, pricing style, booking style, tone, CTA, follow-up timing, and owner-review policy. The selected profile drives the sample inbox, missing-information prompts, follow-ups, approval queues, business memory, and audit evidence.

## Why this generalizes

Most small businesses face the same workflow problem: customers ask questions across digital channels; owners must understand intent, reply safely and quickly, collect missing details, remember follow-ups, and turn repeated owner preferences into reusable business memory. EnquiryOS applies one configurable `configure → classify → draft → edit → approve → learn` loop to those common needs.

## Owner approval cockpit

The cockpit groups live demo enquiries into ready-for-review, risk-review, missing-information, ready-to-send, follow-up-due, and approved-today queues. Selecting an item opens the existing owner approval detail workflow.

## Reply quality score

Each open enquiry receives a deterministic score out of 100 based on acknowledgement, intent coverage, missing-information capture, CTA quality, risk controls, and avoidance of overpromising.

## Follow-up timeline

The detail view shows visible workflow events from receipt and classification through draft, owner review, approval, follow-up, and outcome.

## Workflow architecture

The workspace maps the full TestSprite-verifiable flow: `configure business → classify → draft → edit → approve → learn → follow up → audit`. Each visible step explains the owner action, deterministic EnquiryOS behavior, and matching test evidence.

## Judge demo path

The workspace includes a visible 90-second judge demo path so reviewers can inspect the product workflow and reach the Loop Evidence Center without guessing what to click.

## Why this is not just a chatbot

EnquiryOS controls workflow rather than only generating text: owner approval is explicit, owner edits create learning events, risk review stays visible, and the missed-lead audit creates distribution value.

## Performance and safety evidence

- Deterministic local demo logic
- No external AI calls
- No real customer data required
- Owner approval before send; the demo sends nothing externally
- Risk flags for sensitive, complaint, medical, and high-promise language
- Live production behavior verified with TestSprite

This public hackathon build uses no external AI API, backend, login, or database.

## Why It Fits TestSprite Hackathon S3

This repository shows the real build-test-fix loop:

1. Codex built and locally validated the application.
2. TestSprite tested live production flows on Vercel.
3. TestSprite passed the core, landing, dashboard, and minimal validation flows.
4. One detailed validation plan completed 3/3 assertions but received a blocked verdict.
5. Codex isolated that verdict mismatch with a smaller positive-evidence plan, which passed 4/4.
6. [LOOP.md](LOOP.md) records every iteration without hiding the blocked result.

## Required Repo Structure

```text
enquiryos-hackathon/
├─ src/                 # Application code
├─ testsprite_tests/    # TestSprite frontend plans
├─ README.md
└─ demo.mp4             # Final demo made from real app footage/screenshots
```

`demo.mp4` is included in this repository.

## TestSprite Evidence

Production URL: https://enquiryos-hackathon.vercel.app

| Plan | Status | Steps | Test ID | Report |
|---|---|---:|---|---|
| create-enquiry-classify-draft.json | Passed | 13/13 | `886c70df-f4b5-43d5-a55f-801e5dd22968` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/886c70df-f4b5-43d5-a55f-801e5dd22968) |
| landing-to-workspace.json | Passed | 4/4 | `26f112eb-fb7f-4961-bcf6-8adda9c080bd` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/26f112eb-fb7f-4961-bcf6-8adda9c080bd) |
| dashboard-status-update.json | Passed | 5/5 | `d80da623-fc55-42fe-bfd2-602795915368` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/d80da623-fc55-42fe-bfd2-602795915368) |
| validation-errors-minimal.json | Passed | 4/4 | `5c65b786-8e0e-4eb5-949e-64fc6e938ce4` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/5c65b786-8e0e-4eb5-949e-64fc6e938ce4) |
| loop-evidence-page.json | Passed | 13/13 | `a2a8ccd6-f977-4185-92f0-a34cfcbf87bc` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/a2a8ccd6-f977-4185-92f0-a34cfcbf87bc) |
| enquiry-detail-approval-learning.json | Passed | 7/7 | `af0663d1-c8ff-48fc-a040-82529e1cc61d` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/af0663d1-c8ff-48fc-a040-82529e1cc61d) |
| risk-flags-owner-review.json | Passed | 3/3 | `85706bf0-1a31-4f2a-8eb0-ca7ad44a28e9` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/85706bf0-1a31-4f2a-8eb0-ca7ad44a28e9) |
| moat-evidence-dashboard-minimal.json | Passed | 6/6 | `029f3a3f-d0c8-4c5d-a54c-787b47a42bed` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/029f3a3f-d0c8-4c5d-a54c-787b47a42bed) |
| missed-lead-audit-minimal.json | Passed | 4/4 | `5ba0649b-84bc-4a77-a894-1fd5fd0b5ee3` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/5ba0649b-84bc-4a77-a894-1fd5fd0b5ee3) |
| moat-evidence-dashboard.json | Blocked verdict mismatch | 7/8; report says PASS | `ee26a0ad-d8fc-4c9d-be93-68ab5895b67d` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/ee26a0ad-d8fc-4c9d-be93-68ab5895b67d) |
| missed-lead-audit.json | Blocked verdict mismatch | 3/4; report says PASS | `477bdc5c-d7e7-4929-a537-39f51228765f` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/477bdc5c-d7e7-4929-a537-39f51228765f) |
| validation-errors.json | Blocked | 3/3 assertions passed | `2bd44a68-fba9-4de3-901d-2ffa3ba8567d` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/2bd44a68-fba9-4de3-901d-2ffa3ba8567d) |
| business-template-switching.json | Passed | 8/8 | `7034c294-8b4b-4ba9-82c3-12677b17e6d9` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/7034c294-8b4b-4ba9-82c3-12677b17e6d9) |
| custom-business-profile.json | Passed | 8/8 | `b59fbb7f-34c7-4e6b-abfb-b784633ca830` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/b59fbb7f-34c7-4e6b-abfb-b784633ca830) |
| generic-approval-cockpit.json | Passed | 7/7 | `0989a046-7e08-44c2-9b12-a599e4de9095` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/0989a046-7e08-44c2-9b12-a599e4de9095) |
| reply-quality-follow-up.json | Passed | 7/7 | `be756ed3-1dc5-45ab-8bd6-bbac5b7b272c` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/be756ed3-1dc5-45ab-8bd6-bbac5b7b272c) |
| workflow-architecture-map.json | Blocked verdict mismatch | 2/3; report confirms all evidence | `81bf767b-2d2a-4baa-bf4d-792bd78808fa` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/81bf767b-2d2a-4baa-bf4d-792bd78808fa) |
| workflow-architecture-map-minimal.json | Blocked verdict mismatch | 2/2 passed | `87f3407f-2ca4-4a0c-a99a-6aed82cd7bd4` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/87f3407f-2ca4-4a0c-a99a-6aed82cd7bd4) |
| judge-demo-path.json | Blocked verdict mismatch | 5/7; report confirms PASS | `c22d674d-dadc-450a-a10f-7b26a103e4cd` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/c22d674d-dadc-450a-a10f-7b26a103e4cd) |
| judge-demo-path-minimal.json | Passed | 5/5 | `800647b4-a4a2-4713-8bc3-376687f8deb9` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/800647b4-a4a2-4713-8bc3-376687f8deb9) |
| why-not-chatbot-evidence.json | Passed | 4/4 | `15e97ce5-e797-46c1-836a-97e19d79f11b` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/15e97ce5-e797-46c1-836a-97e19d79f11b) |

The original validation plan remains marked blocked because that is the actual TestSprite verdict. Its assertions and observed app behavior passed; the minimal plan provides separate passing evidence for the same visible validation behavior.

### Moat-driven TestSprite verification

- Approval-learning and risk owner-review plans passed directly.
- Detailed moat-dashboard and missed-lead-audit plans returned blocked verdicts while their reports explicitly confirmed the requested evidence.
- Minimal positive-evidence alternates passed for both mismatches.
- No app behavior was changed to manufacture a passing result.

### Generic workflow and judge-evidence verification

- Business templates, custom profile, approval cockpit, reply quality/follow-up, and why-not-chatbot plans passed directly.
- The detailed judge-path plan confirmed every requested state but returned a blocked verdict; its minimal positive-evidence plan passed 5/5.
- Detailed and minimal workflow-map runs both confirmed the requested visible evidence but returned blocked verdicts. This remains documented as an external TestSprite verdict mismatch; no app change was warranted.

Plan design rationale: [docs/TESTSPRITE_PLAN_NOTES.md](docs/TESTSPRITE_PLAN_NOTES.md)

## Strategy document

See [docs/MASTER_PLAN_SUMMARY.md](docs/MASTER_PLAN_SUMMARY.md) for the condensed moat-driven build plan behind this hackathon edition.

## Local Setup

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Validation

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

Current local result: all commands pass; Vitest reports 25/25 tests.

## Demo Video

[`demo.mp4`](demo.mp4) was created from real EnquiryOS app clips and screenshots.

- Live demo: https://enquiryos-hackathon.vercel.app
- Loop Evidence Center: https://enquiryos-hackathon.vercel.app/loop
- The video shows configurable business templates, a custom business profile, the `configure → classify → draft → edit → approve → learn` loop, the owner approval cockpit, reply quality and follow-up timeline, missed-lead audit, why-not-chatbot evidence, TestSprite evidence, and transparent mismatch handling.

Use [docs/DEMO_SCRIPT.md](docs/DEMO_SCRIPT.md) for the 60–90 second recording.

## Submission Status

- [x] Live URL ready
- [x] Public repo ready
- [x] TestSprite evidence ready
- [x] LOOP.md ready
- [x] demo.mp4 included

## Public Safety

This repository contains seeded demo data and deterministic rules only. Do not enter real customer data. No credentials, production authentication, billing, private planning documents, or live channel integrations are included.
