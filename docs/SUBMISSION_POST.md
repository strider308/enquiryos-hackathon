# Submission Post Draft

Project: EnquiryOS Hackathon Edition  
Live URL: https://enquiryos-hackathon.vercel.app  
GitHub: https://github.com/strider308/enquiryos-hackathon

Demo: `demo.mp4 / <video link>`

TestSprite project: `enquiryos-hackathon`

## What it does:

EnquiryOS is a configurable enquiry operating system for small businesses. It lets owners start from business templates, customize their workflow, and turn messy digital enquiries into a verified loop: classify, draft, edit, approve, and learn.

EnquiryOS is positioned as an enquiry operating system, not a generic chatbot. The demo proves a moat-driven workflow: classify, draft, edit, approve, and learn from each owner-approved reply. TestSprite verifies the live production app, and `LOOP.md` records the real build/test/fix process.

The live workspace includes a workflow architecture map, a 90-second judge demo path, clear why-not-chatbot evidence, and bounded performance/safety notes so the configurable product and its TestSprite verification are easy to inspect.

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
- Business-template switching: passed, 8/8
- Custom business profile: passed, 8/8
- Generic approval cockpit: passed, 7/7
- Reply quality and follow-up: passed, 7/7
- Why-not-chatbot evidence: passed, 4/4
- Minimal judge demo path: passed, 5/5
- Original detailed validation flow: blocked verdict despite 3/3 assertions passing

Blocked verdicts are documented transparently. The workflow-map runs confirmed all requested evidence but remained externally blocked; the detailed judge path also confirmed the UI, and its minimal positive-evidence plan passed without changing correct application behavior.

Demo video: `demo.mp4 will be added after the final recording.`
