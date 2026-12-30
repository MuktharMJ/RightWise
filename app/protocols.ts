import { practical, support, response } from "./practical.ts";
import type { Topic } from "./topics.ts";
type Plan = [string, string, string, string, string, string, string, string];
// Each pair is the action sequence for now, preparation or follow-up.
// The last two fields identify the specific risk and supporting record.
export const plans: Record<string, Plan> = {
  "Refund not received": [
    "Compare the refund date with your statement.",
    "Ask the seller for a refund reference.",
    "Find the cancellation confirmation.",
    "Mark the promised refund date.",
    "Give the reference to your bank for tracing.",
    "Send the seller the bank’s response.",
    "Do not share a PIN to receive a refund.",
    "Refund confirmation",
  ],
  "Damaged product": [
    "Photograph the damage before using the product.",
    "Keep the packaging and serial number.",
    "Read the return conditions.",
    "Prepare pictures of the item and shipping label.",
    "Request a pickup receipt.",
    "Track the replacement or refund separately.",
    "Do not discard packaging before the claim is reviewed.",
    "Damage photos",
  ],
  "Order not delivered": [
    "Check the delivery address and tracking status.",
    "Ask the courier for proof of delivery.",
    "Save the estimated delivery date.",
    "List any missed delivery attempts.",
    "Report the missing parcel to the seller.",
    "Ask for the result of the delivery investigation.",
    "Do not confirm delivery before receiving the parcel.",
    "Tracking history",
  ],
  "Hearing notice": [
    "Identify who issued the notice.",
    "Check the hearing time and reply deadline separately.",
    "Match each allegation to a dated record.",
    "Ask whether a support person can attend.",
    "Request the written decision.",
    "Check the institution’s review procedure and deadline.",
    "Do not circulate a confidential hearing notice.",
    "Hearing notice and schedule",
  ],
  "Fee dispute": [
    "Compare the invoice with the published fee schedule.",
    "Identify the disputed charge.",
    "Calculate the difference between the two amounts.",
    "Find any scholarship or waiver confirmation.",
    "Request a corrected account statement.",
    "Check whether the disputed amount was adjusted.",
    "Do not assume a fee deadline has changed.",
    "Fee schedule and invoice",
  ],
  "Campus grievance": [
    "Identify the campus office handling the issue.",
    "Write a dated description of the incident.",
    "Find the institution’s grievance procedure.",
    "List the specific changes you want.",
    "Track the complaint number.",
    "Ask which office reviews unresolved complaints.",
    "Avoid naming uninvolved students in a public post.",
    "Campus complaint reference",
  ],
  "Incorrect challan": [
    "Look up the challan on the official portal.",
    "Compare the vehicle number and location.",
    "Identify the incorrect entry on the notice.",
    "Gather records showing where the vehicle was.",
    "Check the grievance status with the issuing authority.",
    "Keep the correction or written decision.",
    "Avoid payment links in unsolicited messages.",
    "Challan details",
  ],
  "Traffic stop": [
    "Pull over where it is safe.",
    "Ask which documents are needed for the check.",
    "Check your driving licence and registration.",
    "Locate your insurance details before driving.",
    "Note the time and place of the stop.",
    "Check any new challan on the official portal.",
    "Do not reach for documents while the vehicle is moving.",
    "Stop location and notice",
  ],
  "Payment status": [
    "Check whether the challan payment was debited.",
    "Look up the transaction on the official portal.",
    "Find the challan number and payment receipt.",
    "Match the payment time with your statement.",
    "Report any mismatch using the payment reference.",
    "Save the updated payment status.",
    "Avoid paying twice while the first payment is pending.",
    "Payment transaction reference",
  ],
  "Deposit withheld": [
    "Check the deposit amount in the agreement.",
    "Ask for an itemised list of deductions.",
    "Compare arrival and departure photos.",
    "List rent and utility payments already made.",
    "Dispute specific deductions in writing.",
    "Ask when the remaining deposit will be returned.",
    "Avoid accepting unexplained deductions as final.",
    "Handover photos and deposit receipt",
  ],
  "Repair request": [
    "Identify the damaged area from a safe place.",
    "Notify the person responsible for maintenance.",
    "Check the repair clause in the agreement.",
    "List times when a technician can visit.",
    "Confirm which repairs were completed.",
    "Send a dated reminder about unfinished work.",
    "Do not attempt dangerous electrical repairs.",
    "Repair photographs and messages",
  ],
  "Rent dispute": [
    "Compare the requested rent with the signed amount.",
    "Identify the months in dispute.",
    "Match each payment to a rental month.",
    "Find any notice of a rent increase.",
    "Request a statement of outstanding rent.",
    "Record any agreed change in writing.",
    "Do not rely on an unsigned change to the rent.",
    "Rent receipts and agreement",
  ],
  "Unpaid salary": [
    "Compare the payslip with the bank credit.",
    "Identify the unpaid pay period.",
    "Check attendance records for that period.",
    "Calculate the difference between expected and actual pay.",
    "Ask payroll for a correction date.",
    "Compare the next credit with the outstanding balance.",
    "Do not include unrelated bank transactions in a complaint.",
    "Payslip and attendance record",
  ],
  "Leave request": [
    "Check the requested dates and leave balance.",
    "Find the person who approves leave.",
    "Read the relevant leave policy.",
    "Prepare a handover plan for the requested dates.",
    "Ask for the approval status in writing.",
    "Check whether the leave balance was updated.",
    "Do not assume silence means approval.",
    "Leave application and response",
  ],
  "Contract question": [
    "Identify the exact clause that is unclear.",
    "Check which contract version is current.",
    "Compare the clause with the offer letter.",
    "Write down the change you want explained.",
    "Ask for any agreed amendment in writing.",
    "Keep a copy of the signed version.",
    "Avoid signing a document you have not understood.",
    "Contract clause and version",
  ],
  "Online fraud": [
    "For financial fraud, contact the bank and call 1930 promptly.",
    "Use the bank’s official channel to secure the affected account.",
    "Check transaction alerts and account limits.",
    "Save the bank’s official contact details.",
    "Track the cybercrime report using its reference.",
    "Follow up with the bank about disputed transfers.",
    "Do not share a one-time password or install remote access apps.",
    "Transaction reference and report number",
  ],
  "Fake profile": [
    "Copy the profile link if safe.",
    "Report impersonation using the platform’s reporting tool.",
    "Review which personal details are public.",
    "Enable two-step verification on your account.",
    "Check the response to the impersonation report.",
    "Warn affected contacts through a trusted channel.",
    "Do not send identity documents to the fake profile.",
    "Profile link and timestamp",
  ],
  "Privacy complaint": [
    "Identify the exposed information without spreading it.",
    "Use the platform’s privacy reporting channel.",
    "Check who can see the affected content.",
    "Find the privacy contact for the service.",
    "Check whether the content is still accessible.",
    "Request an update using the privacy complaint number.",
    "Do not repost the exposed information as proof.",
    "Privacy report reference",
  ],
  "Hospital bill": [
    "Ask for a bill listing each charge.",
    "Compare billed services with the estimate.",
    "Request a written estimate for planned care.",
    "Check which items are included in the estimate.",
    "Point out duplicate charges to billing staff.",
    "Ask for a revised invoice if corrections are made.",
    "Do not delay urgent care to collect paperwork.",
    "Itemised bill and estimate",
  ],
  "Medical records": [
    "Identify the dates of treatment.",
    "Ask the records office how to obtain copies.",
    "List the reports and summaries needed.",
    "Confirm how to collect the records privately.",
    "Compare the received copies with your request.",
    "Ask about missing reports by date.",
    "Do not post medical records in public groups.",
    "Record request and visit dates",
  ],
  "Consent questions": [
    "Ask the care team to explain the proposed procedure.",
    "Request an interpreter if needed.",
    "List questions about risks and alternatives.",
    "Ask who will perform the procedure.",
    "Request a copy of the consent form.",
    "Ask the care team to clarify any remaining concerns.",
    "Avoid signing a blank consent form.",
    "Procedure information and consent form",
  ],
  "Immediate safety": [
    "Call 112 if there is immediate danger.",
    "Move to a safer place if possible.",
    "Identify a safe exit and a trusted contact.",
    "Agree on a discreet way to ask for help.",
    "Check whether it is safe to return.",
    "Ask a support service about a safety plan.",
    "Do not risk harm to collect evidence.",
    "Safe contact method",
  ],
  "Support services": [
    "Choose a safe device to contact a support service.",
    "Ask what local help is available.",
    "Decide how the service may contact you.",
    "List any transport or accommodation needs.",
    "Confirm the next appointment privately.",
    "Ask how to reach the assigned support worker.",
    "Avoid leaving sensitive messages on a shared device.",
    "Support service contact",
  ],
  "Report harassment": [
    "Seek help from a safe location.",
    "Keep relevant messages only if safe.",
    "Arrange incidents in date order.",
    "Identify a confidential reporting channel.",
    "Ask how the report will be handled.",
    "Record any further incidents if safe.",
    "Do not confront the person to obtain evidence.",
    "Incident dates and report number",
  ],
  "Failed transfer": [
    "Check the debit and transfer status in the banking app.",
    "Ask the recipient to confirm receipt privately.",
    "Find the transaction number and transfer time.",
    "Check the destination account details privately.",
    "Ask the bank to trace the failed transfer.",
    "Check for a reversal on the statement.",
    "Avoid repeating a transfer before checking its status.",
    "Transfer reference and debit entry",
  ],
  "Bank charges": [
    "Identify the fee description on the statement.",
    "Compare the charge with the published tariff.",
    "Find the fee schedule for your account type.",
    "List previous charges for the same service.",
    "Request an explanation of the fee calculation.",
    "Check the next statement for any adjustment.",
    "Do not send a full statement when a redacted entry will do.",
    "Fee entry and published tariff",
  ],
  "Bank complaint": [
    "Find the bank’s official grievance channel.",
    "Request a complaint number.",
    "Summarise earlier contact with the bank.",
    "List the specific remedy requested.",
    "Review the bank’s final response.",
    "Check eligibility on the RBI portal before escalating.",
    "Avoid sharing banking passwords with anyone handling a complaint.",
    "Bank complaint and written response",
  ],
  "Equal treatment": [
    "Identify the public authority that made the decision.",
    "Ask which criteria were applied.",
    "Compare published criteria with the decision.",
    "Identify comparable cases without exposing private details.",
    "Request reasons for different treatment.",
    "Ask a lawyer to review the comparison.",
    "Do not assume different outcomes alone prove discrimination.",
    "Decision and selection criteria",
  ],
  "Personal liberty": [
    "Ask which authority is restricting movement.",
    "Seek legal assistance promptly.",
    "Keep a trusted legal contact accessible.",
    "Discuss a safe contact plan with family.",
    "Record when the restriction began and ended.",
    "Ask a lawyer to review any written order.",
    "Do not physically obstruct an official.",
    "Order and timeline of restrictions",
  ],
  "Freedom of expression": [
    "Identify the statement or publication being challenged.",
    "Read the exact restriction in the notice.",
    "Keep a copy of the original publication.",
    "Mark the passages mentioned in the notice.",
    "Record any removal or restriction decision.",
    "Ask a lawyer about review options.",
    "Do not assume every restriction is automatically invalid.",
    "Notice and original publication",
  ],
  "Arrest and custody": [
    "Ask for the grounds of arrest.",
    "Request access to a lawyer and notification of a trusted person.",
    "Keep a lawyer’s contact details accessible.",
    "Agree who should be notified in an emergency.",
    "Write down the time of arrest and transfer details.",
    "Ask a lawyer to review the arrest documents.",
    "Do not physically resist arrest.",
    "Arrest memo and station details",
  ],
  "Home search": [
    "Ask the officers to identify themselves and explain the search.",
    "Ask for a copy of the list of seized items.",
    "Keep details of valuable belongings in a safe place.",
    "Identify a trusted legal contact.",
    "Compare the seizure list with items removed.",
    "Ask a lawyer about any missing entries.",
    "Do not interfere with the search or move evidence.",
    "Search record and seizure list",
  ],
  "Police declined a complaint": [
    "Ask the station to acknowledge the written complaint.",
    "Record when and where it was submitted.",
    "Prepare a factual account of the incident.",
    "Keep copies of supporting records.",
    "Ask legal aid about reporting a refusal to the Superintendent of Police.",
    "Keep proof of any further submission.",
    "Do not invent details to strengthen the complaint.",
    "Complaint copy and submission receipt",
  ],
  "Named in a police complaint": [
    "Ask for the complaint or notice reference.",
    "Speak to a lawyer about the allegations.",
    "List the events in chronological order.",
    "Identify documents that support your account.",
    "Confirm any required appearance with your lawyer.",
    "Keep a copy of each response filed.",
    "Do not pressure witnesses or alter records.",
    "Notice and dated correspondence",
  ],
};
export const roles = [
  "All roles",
  "Affected person",
  "Witness",
  "Parent or guardian",
  "Accused person",
];
const context: Record<string, string[]> = {
  "Refund not received": [
    "Note which refund promise you heard.",
    "Help locate the seller’s refund confirmation.",
  ],
  "Damaged product": [
    "Describe the condition of the parcel when opened.",
    "Help photograph the damage before repacking.",
  ],
  "Order not delivered": [
    "Note where you saw the parcel left.",
    "Help compare tracking updates with delivery messages.",
  ],
  "Hearing notice": [
    "Record which hearing instructions you heard.",
    "Ask whether a guardian may attend the hearing.",
    "Request the allegations and the hearing procedure.",
  ],
  "Fee dispute": [
    "Note the amount quoted at the fee counter.",
    "Help compare the receipt and scholarship letter.",
  ],
  "Campus grievance": [
    "Identify the campus location and people you saw.",
    "Help find the campus grievance officer.",
    "Request a copy of the grievance and response deadline.",
  ],
  "Incorrect challan": [
    "Describe the vehicle and location you observed.",
    "Help verify the number plate on the challan.",
    "Identify which entry on the challan you dispute.",
  ],
  "Traffic stop": [
    "Note the sequence of events from a safe distance.",
    "Help locate the requested vehicle documents.",
    "Ask which traffic violation is being alleged.",
  ],
  "Payment status": [
    "Record the payment confirmation you saw.",
    "Help locate the transaction receipt.",
  ],
  "Deposit withheld": [
    "Describe the property condition at handover.",
    "Help organise dated handover photos.",
  ],
  "Repair request": [
    "Note the damage you saw before repairs.",
    "Help arrange a safe time for inspection.",
  ],
  "Rent dispute": [
    "Record the rent amount agreed in your presence.",
    "Help reconcile rent receipts by month.",
    "Identify the disputed rent period and relevant receipts.",
  ],
  "Unpaid salary": [
    "Note the pay dates announced at work.",
    "Help compare payslips with salary credits.",
  ],
  "Leave request": [
    "Describe the approval or refusal you heard.",
    "Help check the leave application dates.",
  ],
  "Contract question": [
    "Note which terms were discussed in your presence.",
    "Help locate the signed contract version.",
    "Identify the clause you are alleged to have breached.",
  ],
  "Online fraud": [
    "Note the suspicious message without opening links.",
    "Help the account holder reach the bank immediately.",
  ],
  "Fake profile": [
    "Note the public profile address if safe.",
    "Help report the impersonating profile.",
    "Identify the profile being attributed to you.",
  ],
  "Privacy complaint": [
    "Describe the exposed information without copying it.",
    "Help find the privacy reporting form.",
    "Identify the specific disclosure under review.",
  ],
  "Hospital bill": [
    "Note which charges staff explained in your presence.",
    "Help compare the bill with the estimate.",
  ],
  "Medical records": [
    "Note when the records request was made.",
    "Ask how an authorised representative can collect records.",
  ],
  "Consent questions": [
    "Record what the care team explained in your presence.",
    "Help the patient list questions for the care team.",
  ],
  "Immediate safety": [
    "Call 112 from a safe place in an emergency.",
    "Help the person reach safety without confronting anyone.",
  ],
  "Support services": [
    "Ask whether the person wants help contacting a service.",
    "Arrange a safe way for the support service to reply.",
  ],
  "Report harassment": [
    "Record only the conduct you witnessed if safe.",
    "Help find a confidential reporting option.",
    "Request the complaint details through the designated channel.",
  ],
  "Failed transfer": [
    "Note the transaction status you personally saw.",
    "Help locate the failed transfer reference.",
  ],
  "Bank charges": [
    "Record the fee quoted by the bank representative.",
    "Help identify the disputed fee on the statement.",
  ],
  "Bank complaint": [
    "Note when the bank acknowledged the complaint.",
    "Help organise replies from the bank.",
  ],
  "Equal treatment": [
    "Describe how the same criteria were applied to others.",
    "Help compare the decision with published criteria.",
  ],
  "Personal liberty": [
    "Note when and where you last saw the person.",
    "Contact legal aid about the restriction on movement.",
  ],
  "Freedom of expression": [
    "Identify the exact words you heard or read.",
    "Help preserve the original publication.",
  ],
  "Arrest and custody": [
    "Note when and where the person was taken.",
    "Find the station and arrange legal assistance.",
    "Ask why you are being arrested and request a lawyer.",
  ],
  "Home search": [
    "Note which rooms were searched in your presence.",
    "Help account for belongings listed during the search.",
    "Ask for a copy of the seizure list and seek legal advice.",
  ],
  "Police declined a complaint": [
    "Note what the station said about accepting the complaint.",
    "Help prepare a copy of the complaint for follow-up.",
  ],
  "Named in a police complaint": [
    "Write down facts you directly observed about the incident.",
    "Help locate a lawyer and the complaint reference.",
    "Review each allegation privately with your lawyer.",
  ],
};
const byRole = [
  [],
  [
    "Write down how the incident affects you.",
    "List the outcome you want before contacting anyone.",
    "Check whether the response resolves your original concern.",
  ],
  [
    "Describe only what you personally observed.",
    "Separate direct observations from information others shared.",
    "Keep a dated copy of your own account.",
  ],
  [
    "Ask the person what support they want.",
    "Agree which records you have permission to help organise.",
    "Check with the person before making further contact.",
  ],
  [
    "Ask for the precise allegation and seek legal advice.",
    "Match each allegation to your own dated records.",
    "Review the written outcome with your lawyer.",
  ],
];
const roleWarnings = [
  "",
  "",
  "Do not speculate about another person’s intentions.",
  "Do not share another person’s records without their permission.",
  "Do not contact witnesses to influence their account.",
];
const roleRecords = [
  "",
  "",
  "Your own observations",
  "Permission to help",
  "Written allegation",
];
export function availableRoles(key: string, i: number) {
  const id = key + "-" + i;
  const result = [1, 2, 3];
  if (
    [
      "car-0",
      "car-1",
      "car-3",
      "car-4",
      "car-6",
      "cap-0",
      "cap-2",
      "shield-1",
      "shield-2",
      "safety-2",
      "house-2",
      "bag-2",
    ].includes(id)
  )
    result.push(4);
  return result;
}
// Select records by incident, never by the numeric position of the active tab.
const supporting: Record<string, string> = {
  "Refund not received": "Proof of payment",
  "Damaged product": "Invoice or order number",
  "Order not delivered": "Seller’s reply or cancellation email",
  "Hearing notice": "Institution policy",
  "Fee dispute": "Notice or fee receipt",
  "Campus grievance": "Relevant emails",
  "Incorrect challan": "Challan or reference number",
  "Traffic stop": "Date and location",
  "Payment status": "Relevant receipts",
  "Arrest and custody": "Date and location",
  "Home search": "Your own observations",
  "Police declined a complaint": "Date and location",
  "Named in a police complaint": "Written allegation",
  "Deposit withheld": "Rental agreement",
  "Repair request": "Landlord messages",
  "Rent dispute": "Rental agreement",
  "Unpaid salary": "Pay slips or attendance",
  "Leave request": "HR correspondence",
  "Contract question": "Employment agreement",
  "Online fraud": "Transaction date",
  "Fake profile": "Timestamps and screenshots",
  "Privacy complaint": "Profile or website URL",
  "Hospital bill": "Visit date",
  "Medical records": "Bill or discharge summary",
  "Consent questions": "Visit date",
  "Immediate safety": "Trusted contact",
  "Support services": "Safe contact method",
  "Report harassment": "Relevant dates if safe to record",
  "Failed transfer": "Redacted statement",
  "Bank charges": "Transaction date",
  "Bank complaint": "Bank complaint number",
  "Equal treatment": "Relevant policy",
  "Personal liberty": "Dates and decisions",
  "Freedom of expression": "Correspondence",
};
export function protocol(t: Topic, i: number, phase: number, role: number) {
  const issue = t.issues[i],
    plan = plans[issue];
  const [first, second] = plan.slice(phase * 2, phase * 2 + 2);
  const focus = plan[7];
  const risk = plan[6];

  const detail = practical[issue];
  const other = [0, 1, 2].filter((p) => p !== phase);
  const helper = role === 2 || role === 3;
  const extra = helper ? support[t.key][role - 2] : response[issue]?.[0];
  const warning = helper ? support[t.key][role] : response[issue]?.[1];
  const current =
    role <= 1
      ? [first, second, detail[phase]]
      : [context[issue][role - 2], extra, byRole[role][phase]];
  const steps = [
    ...current,
    ...other.map((p) => (role <= 1 ? detail[p] : byRole[role][p])),
  ];
  const proof =
    role > 1 ? [focus, roleRecords[role]] : [focus, supporting[issue]];
  const caution = [
    ...(role > 1 ? [warning, roleWarnings[role]] : []),
    detail[phase + 3],
    risk,
    ...other.map((p) => detail[p + 3]),
  ];
  return { issue, steps, proof, caution, first, second, focus, other, current };
}
export const criminalIssues = [
  "Arrest and custody",
  "Home search",
  "Police declined a complaint",
  "Named in a police complaint",
];
export function references(t: Topic, i: number): [string, string][] {
  const bnss = "https://bprd.mha.gov.in/uploads/pdf/Final_BNSS.pdf";
  if (t.key === "car" && i >= 3)
    return [
      [
        "BNSS 2023 · " +
          ["§§ 38, 47–48", "§§ 103, 105", "§ 173(4)", "§ 35"][i - 3],
        bnss,
      ],
      ["National Legal Services Authority", "https://nalsa.gov.in/"],
    ];
  const refs: [string, string][] = [[t.name, t.url]];
  if (t.key === "car")
    refs.push([
      "Motor Vehicles Act",
      "https://indiacode.gov.in/server/api/core/bitstreams/63021720-a17b-466a-8a42-500f09e37736/content",
    ]);
  if (t.key === "safety")
    refs.push([
      "Emergency services",
      "https://www.mha.gov.in/scheme/dial-112-emergency-response-support-system-erss",
    ]);
  return refs;
}
