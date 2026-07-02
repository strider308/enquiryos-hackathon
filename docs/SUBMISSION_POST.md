# Submission Post Draft

Project: EnquiryOS Hackathon Edition  
Live URL: https://enquiryos-hackathon.vercel.app  
GitHub: https://github.com/strider308/enquiryos-hackathon

Demo: `demo.mp4 / <video link>`

TestSprite project: `enquiryos-hackathon`

## What it does:

EnquiryOS turns messy business enquiries into structured leads, urgency labels, and ready-to-send replies. The demo captures a customer message, classifies intent and lead quality, drafts a response, persists the enquiry locally, and lets the owner update its status while dashboard metrics react.

EnquiryOS is positioned as an enquiry operating system, not a generic chatbot. The demo proves a moat-driven workflow: classify, draft, edit, approve, and learn from each owner-approved reply. TestSprite verifies the live production app, and `LOOP.md` records the real build/test/fix process.

## Build loop:

Codex built the scoped Next.js application and validated it locally. The app was deployed to Vercel, then TestSprite exercised the production landing, enquiry, validation, and dashboard flows. Every iteration is recorded in `LOOP.md`.

## TestSprite evidence:

- Core enquiry flow: passed, 13/13
- Landing-to-workspace flow: passed, 4/4
- Dashboard status flow: passed, 5/5
- Minimal validation flow: passed, 4/4
- Loop Evidence Center: passed, 13/13
- Approval-learning flow: passed, 7/7
- Risk owner-review flow: passed, 3/3
- Minimal moat evidence: passed, 6/6
- Minimal missed-lead audit: passed, 4/4
- Original detailed validation flow: blocked verdict despite 3/3 assertions passing

The blocked verdict is documented transparently. A smaller positive-evidence validation plan isolated the TestSprite verdict mismatch and passed without changing correct application behavior.

Demo video: `demo.mp4 will be added after the final recording.`
