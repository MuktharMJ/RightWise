import { topics } from "./topics";
export const origin = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://127.0.0.1:3157"
).replace(/\/$/, "");
export const pages: Record<string, string[]> = {
  "/": [
    "RightWise — Your guide to rights in India",
    "Browse Indian rights guides, review a notice and prepare a written request with links to official resources.",
  ],
  "/explore": [
    "Explore your rights in India",
    "Browse everyday legal situations in English and Hindi. Find guidance for right now, preparation and follow-up.",
  ],
  "/resources": [
    "Official legal resources in India",
    "Find Indian government portals, legal aid and grievance channels by topic.",
  ],
  "/help": [
    "Guided legal information",
    "Choose a situation to prepare a checklist and editable response.",
  ],
  "/offline": [
    "Offline rights guides",
    "Save bilingual pocket guides for ten everyday situations in India.",
  ],
  "/emergency": [
    "Emergency contacts for India",
    "Find emergency numbers and national support services in India.",
  ],
  "/tools": [
    "RightWise tools",
    "Explore document review, guided drafts, case timelines and private file storage.",
  ],
  ...Object.fromEntries(
    topics.map((t) => [
      "/explore/" + t.key,
      [
        t.title + " in India",
        t.hint +
          ". Read practical steps, see what to gather and open " +
          t.name +
          ".",
      ],
    ]),
  ),
};
