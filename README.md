# RightWise

RightWise will help people in India understand everyday legal situations, check official sources and prepare a response they can use.

**SolveX Hackathon 2026 · Kalvium BuildReal · Squad 112**
Sai Rishit Sunku and MJ Mukthar

[Project presentation](docs/RightWise.pdf) · [Evidence and sources](docs/evidence.md) · [Build and test plan](docs/plan.md)

## Project status

This branch contains a pre-event UI prototype, separate from the proposed January build. It includes a responsive landing page, animated Three.js mascot, Framer Motion transitions, account screens, six searchable topics, guided drafts, a case list and an official resource directory.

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

The first end-to-end demo will cover a cancelled online order and an outstanding refund. Offline guides, multilingual access, secure evidence storage and reminders are future work.

## Privacy and limits

Use fictional examples in demos and tests. Never commit personal documents, real order details, contact information, credentials or private case notes. RightWise is intended for legal information and procedural guidance. It cannot determine entitlement or guarantee a result.
