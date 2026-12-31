import { criminalIssues, plans } from "./protocols.ts";
import { extra, additionalTips } from "./extra.ts";
export const topics = [
  {
    key: "shop",
    title: "Consumer rights",
    color: "#ffebdb",
    name: "National Consumer Helpline",
    url: "https://consumerhelpline.gov.in/public/",
    hint: "Refunds, returns and online orders",
    issues: ["Refund not received", "Damaged product", "Order not delivered"],
    proof: [
      "Invoice or order number",
      "Proof of payment",
      "Seller’s reply or cancellation email",
    ],
    questions: [
      "What did you buy and what went wrong?",
      "How did the seller respond?",
    ],
    goal: "Request a refund",
  },
  {
    key: "cap",
    title: "Student rights",
    color: "#dcf7f2",
    name: "UGC e-Samadhan",
    url: "https://samadhaan.ugc.ac.in/",
    hint: "Campus notices, fees and grievances",
    issues: ["Hearing notice", "Fee dispute", "Campus grievance"],
    proof: ["Notice or fee receipt", "Institution policy", "Relevant emails"],
    questions: [
      "What did the institution tell you?",
      "What date or instruction do you need to clarify?",
    ],
    goal: "Ask for written clarification",
  },
  {
    key: "car",
    title: "Police & traffic",
    color: "#e0efff",
    name: "Parivahan eChallan",
    url: "https://echallan.parivahan.gov.in/",
    hint: "Traffic stops, challans and records",
    issues: [
      "Incorrect challan",
      "Traffic stop",
      "Payment status",
      ...criminalIssues,
    ],
    proof: [
      "Challan or reference number",
      "Date and location",
      "Relevant receipts",
    ],
    questions: ["What happened and where?", "Which details should be checked?"],
    goal: "Request a review of the record",
  },
  {
    key: "house",
    title: "Housing",
    color: "#ffe5ef",
    name: "National Legal Services Authority",
    url: "https://nalsa.gov.in/",
    hint: "Rent, deposit returns and repairs",
    issues: ["Deposit withheld", "Repair request", "Rent dispute"],
    proof: ["Rental agreement", "Receipts or photos", "Landlord messages"],
    questions: ["What does your agreement say?", "What happened and when?"],
    goal: "Request a written response",
  },
  {
    key: "bag",
    title: "Workplace",
    color: "#fff3cc",
    name: "Ministry of Labour & Employment",
    url: "https://labour.gov.in/",
    hint: "Unpaid salary, contracts and leave",
    issues: ["Unpaid salary", "Leave request", "Contract question"],
    proof: [
      "Employment agreement",
      "Pay slips or attendance",
      "HR correspondence",
    ],
    questions: [
      "What was agreed with your employer?",
      "What is still unresolved?",
    ],
    goal: "Request an update from HR",
  },
  {
    key: "shield",
    title: "Digital safety",
    color: "#d9f6eb",
    name: "National Cyber Crime Reporting Portal",
    url: "https://cybercrime.gov.in/",
    hint: "Online fraud, privacy and impersonation",
    issues: ["Online fraud", "Fake profile", "Privacy complaint"],
    proof: [
      "Profile or website URL",
      "Timestamps and screenshots",
      "Report reference",
    ],
    questions: ["What did you notice?", "What steps have you already taken?"],
    goal: "Request an investigation",
  },
];
topics.push(...extra);
export type Topic = (typeof topics)[number];
export type Case = {
  id: string;
  key: string;
  issue: string;
  facts: string;
  reply: string;
  goal: string;
  proof: string[];
  draft: string;
  closed: boolean;
  pinned?: boolean;
  events?: { date: string; note: string }[];
  due?: string;
  dueLabel?: string;
  date: string;
};
export const fresh = (topic: Topic): Case => ({
  id: "",
  key: topic.key,
  issue: topic.issues[0],
  facts: "",
  reply: "",
  goal: topic.goal,
  proof: [],
  draft: "",
  closed: false,
  date: "",
});
export function letter(c: Case, tr = (s: string) => s) {
  return [
    tr("Subject:") + " " + tr(c.issue),
    tr("Dear Sir or Madam,"),
    c.facts.trim(),
    c.reply.trim(),
    tr("Requested outcome:") + " " + tr(c.goal.trim()) + ".",
    c.proof.length
      ? tr("Available records:") + " " + c.proof.map(tr).join(", ") + "."
      : "",
    tr("Please confirm receipt and let me know the next steps."),
    tr("Thank you."),
  ]
    .filter(Boolean)
    .join("\n\n");
}

export const tips: Record<string, string[]> = {
  ...additionalTips,
  shop: [
    "Compare the promised refund date with your payment record. Ask the seller for a refund reference before following up.",
    "Photograph the damage and packaging. Note when you opened the parcel and what the seller offered.",
    "Compare tracking updates with the promised date. Record each delay and whether you cancelled.",
  ],
  cap: [
    "Check the notice for a hearing date and a separate reply deadline. Ask the office to confirm anything missing.",
    "Compare your receipt against the published fee schedule and identify the disputed item.",
    "Find the institution’s grievance policy and note which office handles your issue.",
  ],
  car: [
    "Compare the vehicle, date and location with the official record. Note any mismatch.",
    "Write down what happened, when and where. Keep any written notice or receipt.",
    "Check the transaction reference and the portal status before requesting an update.",
    ...criminalIssues.map((issue) => plans[issue][0]),
  ],
  house: [
    "Compare the move-out checklist with any deductions. Ask for a written breakdown.",
    "List the affected areas and when you first reported the issue.",
    "Match receipts against the amounts and dates in the signed agreement.",
  ],
  bag: [
    "Compare your pay slips with the amount received. Note the pay period and any replies from payroll.",
    "Check the current leave policy and keep a copy of your request.",
    "Quote the relevant clause and ask for clarification in writing.",
  ],
  shield: [
    "Contact your bank promptly through a verified channel if a payment is involved. Keep transaction references private.",
    "Record the profile URL and timestamp before reporting it to the platform.",
    "Describe which information is visible and keep the report reference.",
  ],
};
