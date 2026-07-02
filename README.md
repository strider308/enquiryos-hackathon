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

## Deploy to Vercel

Import this repository in Vercel, keep the detected Next.js settings, and deploy with Node.js 20.9 or newer. Phase 2 needs no environment variables. Add the resulting public URL below before running TestSprite.

- Live URL: _To be added after Vercel deployment_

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

The live test descriptions are in `testsprite_tests/`. Run those cases against the Vercel URL after deployment.

Never commit API keys. TestSprite has not run yet; its first real run requires a public deployed URL.

- TestSprite evidence: _To be added after the first real run_

## Hackathon positioning

This scoped build demonstrates the agentic loop: Codex builds, TestSprite tests the public deployment, Codex fixes failures, and `LOOP.md` records each iteration. It is not the private EnquiryOS roadmap or a production CRM.

## Public safety

This repository uses seeded demo data, localStorage, and deterministic rules only. Do not enter real customer data. It contains no credentials, production authentication, billing, private planning documents, or live channel integrations.
