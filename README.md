# EnquiryOS Hackathon Edition

EnquiryOS turns messy customer enquiries from Instagram, WhatsApp, email, websites, and phone calls into structured leads, urgency labels, and ready-to-send replies.

## What the demo does

The Phase 2 demo provides:

- A landing page and owner workspace with seeded demo enquiries
- Deterministic enquiry classification and safe reply drafting
- Browser-local persistence for newly submitted enquiries
- Interactive statuses and metrics that update immediately
- A reset button that restores the public demo seed

No external AI API, backend, login, or database is required.

## Required repo structure

```text
enquiryos-hackathon/
├─ src/                 # Application code
├─ testsprite_tests/    # AI-generated TestSprite test descriptions
├─ README.md
└─ demo.mp4             # Added after the first deployed recording
```

`demo.mp4 will be added after the first deployed demo recording.`

## Local setup

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Local validation

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

Phase 2 validation status:

- `npm install`: PASS — 0 vulnerabilities
- `npm run typecheck`: PASS
- `npm run lint`: PASS
- `npm run test`: PASS — 7/7 tests
- `npm run build`: PASS

## Live Demo

Production URL: https://enquiryos-hackathon.vercel.app

Deployment provider: Vercel

First production deployment: 2026-07-02

Status: Live

## Deployed Routes

- `/`
- `/workspace`
- `/enquiries/new`

## TestSprite

Official package: `@testsprite/testsprite-cli`

Interactive setup:

```bash
npm install -g @testsprite/testsprite-cli
testsprite setup
```

Non-interactive Codex setup:

```bash
TESTSPRITE_API_KEY=sk-... testsprite setup --from-env --yes --agent codex
```

The live test descriptions are in `testsprite_tests/`.

Never commit API keys.

## TestSprite Evidence

Production URL: https://enquiryos-hackathon.vercel.app

| Plan | Result | Test ID | Notes |
|---|---|---|---|
| create-enquiry-classify-draft.json | Passed | [886c70df-f4b5-43d5-a55f-801e5dd22968](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/886c70df-f4b5-43d5-a55f-801e5dd22968) | 13/13 steps |
| landing-to-workspace.json | Passed | [26f112eb-fb7f-4961-bcf6-8adda9c080bd](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/26f112eb-fb7f-4961-bcf6-8adda9c080bd) | 4/4 steps |
| validation-errors.json | Blocked | [2bd44a68-fba9-4de3-901d-2ffa3ba8567d](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/2bd44a68-fba9-4de3-901d-2ffa3ba8567d) | 3/3 steps passed; TestSprite returned a blocked verdict while confirming every assertion |
| validation-errors-minimal.json | Passed | [5c65b786-8e0e-4eb5-949e-64fc6e938ce4](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/5c65b786-8e0e-4eb5-949e-64fc6e938ce4) | 4/4 steps; added to isolate the original TestSprite verdict mismatch |
| dashboard-status-update.json | Passed | [d80da623-fc55-42fe-bfd2-602795915368](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/d80da623-fc55-42fe-bfd2-602795915368) | 5/5 steps |

## Hackathon positioning

This scoped build demonstrates the agentic loop: Codex builds, TestSprite tests the public deployment, Codex fixes failures, and `LOOP.md` records each iteration. It is not the private EnquiryOS roadmap or a production CRM.

## Public safety

This repository uses seeded demo data, localStorage, and deterministic rules only. Do not enter real customer data. It contains no credentials, production authentication, billing, private planning documents, or live channel integrations.
