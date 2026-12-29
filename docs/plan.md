# Build and test plan

## Five-day scope

| Date in January 2027 | Deliverable | Check |
| --- | --- | --- |
| 4 | Set up Next.js and TypeScript, document official sources and rules | Each rule has a source, jurisdiction and review date |
| 5 | Build the guided refund flow and supporting guides | Run Vitest checks for missing facts and contradictory dates |
| 6 | Add document explanations, complaint drafting and PDF export | Use Playwright to verify that edits appear in the exported draft |
| 7 | Deploy on Vercel and run the student pilot | Test the deployed URL on mobile and record anonymised observations |
| 8 | Review page load times and errors, finish documentation and record the walkthrough | Publish test and performance evidence with the release commit |

## Proposed architecture

- The Next.js interface collects facts and lets the user correct them.
- Server routes select reviewed rules and source links from PostgreSQL on Neon.
- The user chooses which text to share with AI. The assistant explains passages and drafts from confirmed facts.
- The browser retains case progress locally and exports a PDF. Keep case content out of logs.

## Demo acceptance criteria

Use a fictional ₹1,499 order cancelled after two delivery delays.

- [ ] A user can browse the refund guide and open its official sources.
- [ ] The navigator asks for missing facts instead of inventing dates or promises.
- [ ] The evidence checklist identifies the receipt, cancellation email and seller reply.
- [ ] The checklist remains usable if the AI service is unavailable.
- [ ] The user can correct the amount, download the revised complaint and clear local progress.
- [ ] No complaint is sent automatically.

## Final documentation

Add verified setup commands, environment variable names, API examples, the deployment URL and walkthrough link to the README. Include measured performance, test results and known limitations. Use the shared SolveX template when available.
