# EnquiryOS Hackathon Edition

EnquiryOS turns messy business enquiries into structured leads, urgency labels, and ready-to-send replies.

## Live Demo

https://enquiryos-hackathon.vercel.app

## Deployed Routes

- `/`
- `/workspace`
- `/enquiries/new`
- `/loop`

## Loop Evidence Center

Judges can inspect the live Codex/TestSprite verification story at:

https://enquiryos-hackathon.vercel.app/loop

## What It Does

- Captures enquiries from common business channels
- Classifies intent and lead quality with deterministic rules
- Generates a ready-to-send reply draft
- Tracks enquiry status
- Updates dashboard metrics as statuses change
- Stores demo data locally for the session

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
└─ demo.mp4             # Added after the final recording
```

`demo.mp4 will be added after the final recording.`

## TestSprite Evidence

Production URL: https://enquiryos-hackathon.vercel.app

| Plan | Status | Steps | Test ID | Report |
|---|---|---:|---|---|
| create-enquiry-classify-draft.json | Passed | 13/13 | `886c70df-f4b5-43d5-a55f-801e5dd22968` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/886c70df-f4b5-43d5-a55f-801e5dd22968) |
| landing-to-workspace.json | Passed | 4/4 | `26f112eb-fb7f-4961-bcf6-8adda9c080bd` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/26f112eb-fb7f-4961-bcf6-8adda9c080bd) |
| dashboard-status-update.json | Passed | 5/5 | `d80da623-fc55-42fe-bfd2-602795915368` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/d80da623-fc55-42fe-bfd2-602795915368) |
| validation-errors-minimal.json | Passed | 4/4 | `5c65b786-8e0e-4eb5-949e-64fc6e938ce4` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/5c65b786-8e0e-4eb5-949e-64fc6e938ce4) |
| loop-evidence-page.json | Passed | 13/13 | `a2a8ccd6-f977-4185-92f0-a34cfcbf87bc` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/a2a8ccd6-f977-4185-92f0-a34cfcbf87bc) |
| validation-errors.json | Blocked | 3/3 assertions passed | `2bd44a68-fba9-4de3-901d-2ffa3ba8567d` | [View report](https://www.testsprite.com/dashboard/tests/7ecbbd0c-13f1-449e-be42-677f09ef5cc7/test/2bd44a68-fba9-4de3-901d-2ffa3ba8567d) |

The original validation plan remains marked blocked because that is the actual TestSprite verdict. Its assertions and observed app behavior passed; the minimal plan provides separate passing evidence for the same visible validation behavior.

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

Current local result: all commands pass; Vitest reports 7/7 tests.

## Demo Video

`demo.mp4 will be added after the final recording.`

Use [docs/DEMO_SCRIPT.md](docs/DEMO_SCRIPT.md) for the 60–90 second recording.

## Submission Status

- [x] Live URL ready
- [x] Public repo ready
- [x] TestSprite evidence ready
- [x] LOOP.md ready
- [ ] demo.mp4 pending

## Public Safety

This repository contains seeded demo data and deterministic rules only. Do not enter real customer data. No credentials, production authentication, billing, private planning documents, or live channel integrations are included.
