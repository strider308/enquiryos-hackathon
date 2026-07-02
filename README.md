# EnquiryOS Hackathon Edition

EnquiryOS turns messy customer enquiries from Instagram, WhatsApp, email, websites, and phone calls into structured leads, urgency labels, and ready-to-send replies.

## What the demo does

The public demo provides a landing page, a deterministic owner workspace, and an enquiry form that classifies messages and drafts safe replies without external AI APIs.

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

## Test commands

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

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

Never commit API keys. TestSprite has not run yet; its first real run requires a public deployed URL.

- Live URL: _To be added after Vercel deployment_
- TestSprite evidence: _To be added after the first real run_

## Hackathon positioning

This scoped build demonstrates the agentic loop: Codex builds, TestSprite tests the public deployment, Codex fixes failures, and `LOOP.md` records each iteration. It is not the private EnquiryOS roadmap or a production CRM.

## Public safety

This repository uses demo data and deterministic rules only. It contains no credentials, customer data, production authentication, billing, private planning documents, or live channel integrations.
