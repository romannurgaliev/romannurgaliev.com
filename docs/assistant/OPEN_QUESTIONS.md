# Open questions — AI Portfolio Assistant

Decisions and facts that need Roman. **Blocks launch** = can't ship a trustworthy v1 without it. Everything else has a safe default (stated) and can be answered later.

## A. Content that isn't Roman's

| # | Question | Default until answered | Blocks launch |
|---|---|---|---|
| Q1 | The "Career Positioning & Hiring Intelligence" block: part 1 (FAANG interviews, $1M ask, interview course) is from a Telegram channel and is excluded. Are parts 2–5 (four senior-interview questions, prep framework, hiring signals, networking) also from that channel? | Treat as not Roman's. `perspective` domain disabled. | No |
| Q2 | If you want the bot to discuss hiring in general ("What makes a Staff designer?"), which statements do you hold as your own view, and which should be shown as general industry practice? | Bot declines general hiring essays and redirects to your evidence. | No |
| Q3 | Research list (Paul Adams, Sackett et al. 2022, NN/g, Figma 2026, Julie Zhuo, McKinsey, Ladders 2018, Laszlo Bock): use at all? Each claim would be checked against the source first. | Not used. | No |

## B. Missing facts (from SOURCE_INVENTORY §5)

| # | Question | Default | Blocks launch |
|---|---|---|---|
| Q4 | Antara: when did the part-time work after Oct 2024 end? Did it overlap with DeDust (Mar–Sep 2025)? | Bot says "part-time from Oct 2024", no end date | No (but fix on site too) |
| Q5 | ~~Tools~~ **Answered 2026-11-28:** Figma; prototypes in code (Claude Code, HTML); analytics (PostHog, Mixpanel). Skills beyond tools still not listed. | — | Resolved |
| Q6 | ~~Languages~~ **Answered 2026-11-28:** Russian (native), English (professional working). | — | Resolved |
| Q7 | Availability / notice period: should the bot say anything, or always route to you? | Route to contact | No |
| Q8 | Preferred company size, stage, team setup, time-zone overlap? | Route to contact | No |
| Q9 | Total years of experience: is there a number you want stated ("product designer since 2019")? | Bot doesn't state a total; can list dates | No |
| Q10 | ~~Weaknesses~~ **Answered 2026-11-28:** direct answer from an approved list (few hard metrics; little large-org experience; no design degree) + "not the right hire if…" (design manager, maintaining a system in a large org, brand/illustration). Never: salary, reasons for leaving, visa, personal. See CONVERSATION_DESIGN §6.2–6.3. | — | Resolved |
| Q22 | ~~Site wording~~ **Done 2026-11-28:** contact text now reads "Senior Product Designer and hands-on Design Lead roles … leading the design of a product, not managing a team." | — | Resolved |
| Q11 | Reasons for leaving Brighty (Apr 2026) and DeDust (Sep 2025): say anything? | Not stated; route to you | No |

## C. Product decisions

| # | Question | Options | Default proposal | Blocks launch |
|---|---|---|---|---|
| Q12 | Model. **Answered 2026-11-28:** choose by golden-set results across Opus 5.5 / Sonnet 5.5 / Haiku 5.5. | — | Decided after the eval run |
| Q13 | Monthly spend cap. **Answered 2026-11-28:** paid Anthropic API with a small cap — $10/month in the Anthropic Console (raise later if real traffic needs it). Free-tier providers declined. | — | Resolved |
| Q14 | Keep conversation logs. **Answered 2026-11-28:** yes, anonymized transcripts for 30 days, with a one-line notice in the chat. Needs a short privacy note on the site. | — | Resolved |
| Q15 | Success counters (CV downloads, contact clicks from chat) — anonymous, no cookies | Yes / No | Yes | No |
| Q16 | Where the chat lives: every page, or home only? Shown on phones? | — | Every page, including phones | No |
| Q17 | Russian interface (not just Russian answers)? The site is English only. | — | Answers only | No |
| Q18 | Starter message and chips wording | — | See CONVERSATION_DESIGN §1 | No |
| Q19 | Static anchors on case sections so chat links scroll reliably (small site change: `id` on each `.case-section`, or a re-scroll in `case-nav.js`) | A · B | A | No |
| Q20 | Should the bot ever mention the hidden "Earlier" jobs (in the PDF, hidden on the site)? | Yes, they're in the public PDF · Only if asked · Never | Only if asked | No |
| Q21 | Is it fine that the bot names Surfshark (as it appears in your bio) when correcting "is Surfshark your employer?" | — | Yes, as a competitor only | No |

## D. Contradictions to fix on the site first

| # | Item | Proposed fix (needs your OK) |
|---|---|---|
| C1 | CV Antara period "Feb 2021–May 2024" vs case page "…, part-time from Oct 2024" | Align the CV header with the case page, or leave as is and let the bullet carry it |
| C3 | Home card "DevCrowd's 2023 survey of product designers" vs CV "…of Russian-speaking product designers" | Optional: add "Russian-speaking" on the card |

## E. Assumptions made in the specs (correct me if wrong)

- The assistant speaks *about* you in third person, never as you.
- The site stays English; Russian answers are a bonus.
- No lead capture form; contact goes straight to your email/Telegram/LinkedIn.
- GitHub, X and Instagram (in the page's structured data) are not offered as contacts.
- A Netlify Function is acceptable as the one piece of server code on the site.
- Anthropic is the model provider; the API key will be yours, in a separate workspace with a spend limit.
