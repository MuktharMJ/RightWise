# RightWise

RightWise will help people in India understand everyday legal situations, check official sources and prepare a response they can use.

**SolveX Hackathon 2026 · Kalvium BuildReal · Squad 112**
Sai Rishit Sunku and MJ Mukthar

[Project presentation](docs/RightWise.pdf) · [Evidence and sources](docs/evidence.md) · [Build and test plan](docs/plan.md)

## Project status

This branch contains a pre-event UI prototype, separate from the proposed January build. It includes a responsive landing page, animated Three.js mascot, Framer Motion transitions, account screens, ten searchable topics, guided drafts, a case list and an official resource directory.

## Local preview

Use Node 22.17 or newer with built-in SQLite support. Install dependencies with `npm ci`, run `npm run dev`, then visit http://localhost:3000. For a production build run `npm run build` followed by `npm start`. Run the workflow tests with `npm test`.

Try **Get guidance → Consumer rights**. Enter sample facts, select available records, generate a draft and choose **Print / Save PDF**. Select **Save as PDF** in your browser. Save the case to reopen it from My cases.

Use fictional data. The draft builder uses templates, not a live AI provider. Accounts use a local SQLite file in `.data/` and require writable persistent disk. Guest and account drafts live in browser storage. They do not sync between devices or provide secure isolation on a shared computer. Do not use real case data. Public deployment requires a hosting and privacy review, authentication hardening and legal content review.

## The problem

A student who has paid for an order that never arrived may have a receipt, a cancellation email and several unanswered messages. They still need to work out which records matter, where to raise the issue and what to ask for.

## How RightWise will help

1. **Explore** — Search short guides on refunds, traffic stops and campus notices. Open the source behind each explanation.
2. **Get Help** — Answer questions about an incident. Review dates and details alongside the original text.
3. **Take Action** — Check the evidence list, edit a complaint and download a PDF. The user decides whether to send it.

The first end-to-end demo will cover a cancelled online order and an outstanding refund. The prototype also provides English and Hindi pocket guide downloads, an encrypted local vault and calendar exports.

## Privacy and limits

Use fictional examples in demos and tests. Never commit personal documents, real order details, contact information, credentials or private case notes. RightWise is intended for legal information and procedural guidance. It cannot determine entitlement or guarantee a result.

## Explore the prototype

- **Explore rights** filters by topic and stage. Hindi is available for guide summaries and pocket guides. Pocket downloads are plain text files.
- **Ask RightWise** matches the question to local guides and shows source links. If a compatible browser already has its built-in LanguageModel available, it can also answer from the selected guide. Otherwise the app displays the matching guide text. Check generated answers against the source.
- **Document reader** accepts pasted text, TXT and selectable text from the first 20 pages of a PDF. It extracts lines locally and can summarize with the browser model. It does not perform OCR.
- **Evidence vault** encrypts files in browser storage with a separate passphrase. Clearing site data deletes the vault. Lost passphrases cannot be recovered. The case list and timeline are separate and unencrypted.
- **Appearance** follows the system on first visit and remembers explicit choices locally. The header switch adapts TheUncoder’s Halftone effect. Reduced motion and browsers without View Transitions switch instantly.

## Hosting

Set NEXT_PUBLIC_SITE_URL to the public HTTPS origin before building to generate canonical links, robots.txt and sitemap.xml. The local preview defaults to http://127.0.0.1:3157. Use a Node server with persistent storage for SQLite. Keep private pages out of the sitemap. Use fictional data until the reviews above are complete.
