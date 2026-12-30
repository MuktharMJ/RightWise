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

- **Explore rights** offers 34 situations across 10 categories. Open a category and choose a protocol. Changing stage or role changes the steps. The checklist tracks progress for each combination while the protocol is open. Download any voice note before leaving the page. The location control creates a map link and leaves sharing to the user. Filter by stage and role, expand a checklist, or bookmark guides in the current browser. Pocket downloads are plain text in the selected language.
- **Ask RightWise** accepts typed questions, editable speech dictation and one PDF or TXT attachment at a time. Remove the file or reset the conversation to stop using it for future questions. Earlier excerpts stay visible until reset. The app matches questions to local guides and shows source links. If a compatible browser already has its built-in LanguageModel available, it can also answer from the selected guide. Otherwise the app displays the matching guide text. Check generated answers against the source.
- **Document reader** accepts pasted text, TXT and selectable text from the first 20 pages of a PDF. It extracts lines locally and can summarize with the browser model. It does not perform OCR.
- **Evidence vault** encrypts files in browser storage with a separate passphrase. Clearing site data deletes the vault. Lost passphrases cannot be recovered. The case list and timeline are separate and unencrypted.
- **Appearance** follows the system on first visit and remembers explicit choices locally. The header switch adapts TheUncoder’s Halftone effect. Reduced motion and browsers without View Transitions switch instantly.

## Hosting

Set NEXT_PUBLIC_SITE_URL to the public HTTPS origin before building to generate canonical links, robots.txt and sitemap.xml. The local preview defaults to http://127.0.0.1:3157. Use a Node server with persistent storage for SQLite. Keep private pages out of the sitemap. Use fictional data until the reviews above are complete.

## Languages and accessibility

Use the language button in the header to choose English or a scheduled Indian language. Each selection loads one static catalog from public/languages and persists in the browser. Urdu, Kashmiri and Sindhi use a right-to-left layout. Meitei uses Bengali script. Bookmarks and case identifiers stay consistent when the interface changes. User input, original document excerpts, existing drafts and chat history retain their original wording.

The translated catalogs are machine-assisted drafts generated offline from interface and guide text with AI4Bharat IndicTrans2 (Gala et al., TMLR 2023, en-indic-dist-200M). No private documents were used for translation. Native-speaker and legal review are still required before public use. Verify high-stakes details against the original official sources. Some low-resource languages may have mixed scripts. Check font coverage on target devices.

Speech uses the browser SpeechRecognition API with the selected locale after confirmation. The browser may process speech remotely. Support varies by device and language. Review the transcript before sending. Attachments are processed locally with the document reader limits and are never added to the vault automatically. On-device AI only receives a short extract, with a 5,000-character source budget. Without the model, the app shows original excerpts and related guides. Matching is keyword-based and can miss non-English phrasing.

## File handling

Ask RightWise and Document Reader accept one PDF with selectable text or one UTF-8 TXT file at a time. The vault also accepts JPG, PNG and WebP. The maximum size per file is 10 MB (10,000,000 bytes). The progress bar represents local processing stages, including file checks, reading and, in the vault, encryption and storage. Pause and cancel apply at the next processing checkpoint, before committing the result. The retry control opens the file picker again. Rejection leaves the previous content in place. File validation checks common format errors and does not scan for malware. The vault stores PDF originals without text extraction.

## Profile, settings and drafts

The landing page, sign-in, signup, emergency contacts and official directory are public. Opening a scenario while signed out takes you to login and returns you to that scenario after authentication. Google sign-in is a design preview. Use email and password to test the flow.

Open the avatar for profile, settings, appearance, saved guides and logout. Account name, email and password changes use the local SQLite service. Email and password changes require the current password and end other sessions. Email ownership verification and third-party login are outside this prototype. Photos, time zone, in-app reminders and reading preferences stay in this browser. Case export creates an unencrypted JSON file. Keep that download private.

Drafts accept up to five PDF, TXT, JPEG, PNG or WebP attachments per save. Use in draft copies a selected passage from a text file or searchable PDF into the editable facts field. This copied text becomes part of the unencrypted case. Attached originals are saved separately in the local encrypted vault and excluded from printed drafts. Keep your original files.

## Optional document translation

Review and highlighting run in the browser. Selecting Translate highlights sends visible English excerpts to the RightWise server. Translate document sends the extracted English text and matching excerpts in batches to the same server. Select the target interface language before translating. Show original restores the source. If numeric values change during translation, the affected passage stays in English. The server runs scripts/translate.py locally on that server without calling a hosted translation provider. Check the original wording before relying on a translation.

For this optional feature install sentencepiece, ctranslate2 and indic-nlp-library into a Python environment. Set RIGHTWISE_PYTHON to its executable and RIGHTWISE_MODEL to the directory containing the CTranslate2 conversion of IndicTrans2 en-indic-dist-200M, its vocabularies and model.SRC and model.TGT. Set RIGHTWISE_LIBS only if those dependencies are installed in a separate directory. Use absolute paths in .env.local and restart Next.js. Model files stay outside Git. Without this configuration the reader still shows original excerpts and localized headings.
