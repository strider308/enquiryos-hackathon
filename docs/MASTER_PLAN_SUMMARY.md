# EnquiryOS Hackathon Edition — Master Plan Summary

## North star

The goal is not to migrate the full private EnquiryOS roadmap. This public hackathon edition proves a focused idea: many small businesses can configure the same enquiry workflow, every customer enquiry becomes structured, and every owner-approved reply can make the system more business-specific.

## Product positioning

EnquiryOS is not a generic or vertical-specific chatbot. It is a configurable enquiry operating system for missed-lead recovery, owner-approved replies, and explainable business learning. Example profiles are starting templates rather than product boundaries. The owner stays in control, especially when a message contains risk.

## Core workflow

`configure → classify → draft → edit → approve → learn`

- **Configure:** choose a generic business template and customize the operating profile.
- **Classify:** identify intent, urgency, lead quality, matched rules, and risk.
- **Draft:** create a deterministic, explainable reply and next step.
- **Edit:** let the owner add business context or correct the draft.
- **Approve:** record the final reply locally; nothing is auto-sent.
- **Learn:** turn meaningful owner edits into visible learning events and business memory.

## Scope

In scope:

- landing page
- demo workspace
- business templates and a custom local business profile
- enquiry inbox and detail
- deterministic classification and draft reply
- owner edit and approval
- learning log and business memory
- risk flags
- moat evidence dashboard
- missed-lead audit
- TestSprite loop evidence

Out of scope:

- real WhatsApp or Instagram integrations
- billing
- production authentication
- real CRM sync
- external AI APIs
- private EnquiryOS roadmap migration

The demo deliberately shows broad platform configurability without claiming real external integrations or production readiness.

## Moat strategy

- **Workflow moat:** structured intake, classification, owner review, approval, outcome, and follow-up.
- **Data moat:** owner edits become explainable learning events and reusable business memory.
- **Trust moat:** risky language is flagged and requires human review before approval.
- **Distribution moat:** the missed-lead audit makes lead leakage visible and recommends fixes.

Future moats—ecosystem, network, scale, and physical infrastructure—are intentionally outside this hackathon scope.

## TestSprite loop strategy

- TestSprite validates the live deployed app, not localhost.
- `LOOP.md` records actual agent, test, failure, and fix iterations.
- Plans use positive visible assertions and stable `data-testid` selectors.
- The original validation verdict mismatch remains documented transparently.
- A minimal validation plan passed and provides reliable visible evidence.

## Judge-facing loop evidence

- **Workflow Architecture Map:** exposes `configure → classify → draft → edit → approve → learn → follow up → audit`, with the owner action, product behavior, and TestSprite proof for each step.
- **90-second Judge Demo Path:** gives reviewers a short, visible route through the product and Loop Evidence Center.
- **Why Not Chatbot:** distinguishes workflow, learning, trust, and audit value from text generation alone.
- **Performance and safety evidence:** states the deterministic, local, no-external-AI boundaries and visible owner-review controls without claiming production compliance.

These sections exist because the hackathon judges the real CLI testing loop. Product behavior and its verification therefore need to be inspectable in the live app, not buried only in documentation.

## Demo script

1. Start on the landing page.
2. Open the workspace and configure a business template.
3. Open a high-intent enquiry.
4. Show classification and the draft reply.
5. Edit and approve the reply.
6. Show the learning log and business memory.
7. Show the missed-lead audit.
8. Open the Loop Evidence Center.

## Final acceptance checklist

- [x] Live URL works
- [ ] Public repository URL added
- [x] README complete
- [x] LOOP.md complete
- [x] Existing TestSprite evidence recorded
- [x] New moat-driven TestSprite plans deployed and run; verdict mismatches documented
- [x] Final local validation passes
- [x] No secrets committed
- [x] Demo video is explicitly pending
