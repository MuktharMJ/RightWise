const sources = {
  consumer: [
    "Consumer Protection Act 2019",
    "https://consumeraffairs.gov.in/public/upload/files/CP%20Act%202019_1732700731.pdf?hl=en-IN",
  ],
  commerce: [
    "Consumer Protection (E-Commerce) Rules 2020",
    "https://consumeraffairs.gov.in/public/upload/files/E%20commerce%20rules_1732703966.pdf",
  ],
  campus: [
    "UGC Student Grievance Regulations 2023",
    "https://www.ugc.gov.in/regulations/UGC_Regulations_Student_Centric",
  ],
  mv: [
    "Motor Vehicles Act 1988",
    "https://indiacode.gov.in/server/api/core/bitstreams/63021720-a17b-466a-8a42-500f09e37736/content",
  ],
  digital: [
    "Central Motor Vehicles Rules 1989",
    "https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=3&relid=193309",
  ],
  housing: [
    "Transfer of Property Act 1882",
    "https://indiacode.gov.in/server/api/core/bitstreams/92b9f61c-99a5-4afa-a9f9-28f5aff24c61/content",
  ],
  contract: [
    "Indian Contract Act 1872",
    "https://indiacode.gov.in/server/api/core/bitstreams/e7571d39-11a7-4a2c-86e3-c515ae43e617/content",
  ],
  labour: [
    "Code on Wages 2019",
    "https://www.labour.gov.in/static/uploads/2025/06/c328da14bbb15fc4ad571dc33e7a4ab3.pdf?v=20261118023616",
  ],
  osh: [
    "Occupational Safety, Health and Working Conditions Code 2020",
    "https://indiacode.gov.in/server/api/core/bitstreams/3a7333e5-1f94-4f64-aff7-be67c0e63435/content",
  ],
  cyber: [
    "Information Technology Act 2000",
    "https://indiacode.gov.in/server/api/core/bitstreams/770a7d02-48f2-4274-bab9-10d0f48ee264/content",
  ],
  it: [
    "IT Intermediary Rules 2021",
    "https://www.meity.gov.in/documents/act-and-policies/information-technology-intermediary-guidelines-and-digital-media-ethics-code-rules-2021-it-rules-2021-IjM5QjMtQWa?pageTitle=Information-Technology-%28Intermediary-Guidelines-and-Digital-Media-Ethics-Code%29-Rules%2C-2021",
  ],
  newrbi: [
    "RBI • Commercial bank customer liability",
    "https://www.rbi.org.in/scripts/BS_CircularIndexDisplay.aspx?Id=13543",
  ],
  patient: [
    "Charter of Patients’ Rights and Responsibilities",
    "https://clinicalestablishments.mohfw.gov.in/sites/default/files/2023-06/3181.pdf",
  ],
  dv: [
    "Protection of Women from Domestic Violence Act 2005",
    "https://indiacode.gov.in/server/api/core/bitstreams/6b88d866-050f-4779-a212-6676d85e1519/content",
  ],
  posh: [
    "Sexual Harassment of Women at Workplace Act 2013",
    "https://indiacode.gov.in/server/api/core/bitstreams/c549b54b-4a33-4cda-b6b0-a3eb801965cb/content",
  ],
  bank: [
    "RBI • Failed transaction timelines",
    "https://rbi.org.in/commonman/Upload/English/Notification/PDFs/NT6720092019.pdf",
  ],
  rbi: [
    "RBI Ombudsman Scheme",
    "https://www.rbi.org.in/commonman/Upload/English/FAQs/PDFs/RBIOS01072026.pdf",
  ],
  constitution: [
    "Constitution of India",
    "https://www.legislative.gov.in/static/uploads/2025/07/a9a17323c7cf9baa66a29fa8887e5c3e.pdf",
  ],
  bnss: [
    "Bharatiya Nagarik Suraksha Sanhita 2023",
    "https://bprd.mha.gov.in/uploads/pdf/Final_BNSS.pdf",
  ],
  evidence: [
    "Bharatiya Sakshya Adhiniyam 2023",
    "https://indiacode.gov.in/server/api/core/bitstreams/fa0f7526-d871-41f2-a644-2a42952211f5/content",
  ],
  aid: ["Legal Services Authorities Act 1987", "https://nalsa.gov.in/faqs/"],
  guardian: [
    "Juvenile Justice Act 2015",
    "https://indiacode.gov.in/server/api/core/bitstreams/c6bfc8fe-cca8-4200-83c0-4ffe9e9e46f3/content",
  ],
} as const;
const provisions = {
  refund: [
    "consumer",
    "§39",
    "A consumer commission can order a refund or replacement if the complaint succeeds. Keep the promised refund date and payment record.",
  ],
  defect: [
    "commerce",
    "rr.6(3),7(4)",
    "Covered online sellers cannot refuse a return and refund for defective goods. Compare the item with the listing and record the defect.",
  ],
  late: [
    "commerce",
    "rr.6(3),7(4)",
    "Late delivery can support an online refund claim. The rules make an exception for delays caused by events beyond the seller’s control.",
  ],
  seller: [
    "commerce",
    "r.4",
    "An online marketplace must provide a grievance process. Use the published contact and keep the complaint number.",
  ],
  claim: [
    "consumer",
    "§35",
    "An eligible consumer can file a complaint with the appropriate District Commission. Check jurisdiction and time limits first.",
  ],
  service: [
    "consumer",
    "§§2(11),2(42)",
    "A failure in a covered paid service may support a consumer complaint. Identify the service promised and where it fell short.",
  ],
  fees: [
    "campus",
    "Reg.3",
    "At covered institutions, demands above published fees can qualify as a student grievance. Compare the prospectus with the demand.",
  ],
  panel: [
    "campus",
    "Reg.5",
    "A student grievance committee must follow principles of natural justice. For a disciplinary hearing, check the separate campus procedure.",
  ],
  appeal: [
    "campus",
    "Regs.5–8",
    "A student can challenge a grievance committee decision before the Ombudsperson. Check the appeal period from receipt of the decision.",
  ],
  fine: [
    "mv",
    "§200",
    "Only specified offences can be settled by compounding. Check the state notification for the authorised officer and amount.",
  ],
  camera: [
    "mv",
    "§136A",
    "Electronic road enforcement is regulated. Compare the recorded location, vehicle and time with the notice before disputing it.",
  ],
  papers: [
    "mv",
    "§130",
    "The law sets out who can demand driving and vehicle documents. Check which document the officer is asking for.",
  ],
  digital: [
    "digital",
    "Rule 139",
    "Issued digital vehicle documents in DigiLocker or mParivahan can be presented for verification. A gallery photo is different.",
  ],
  lease: [
    "housing",
    "§108(l)",
    "Unless the agreement or local usage provides otherwise, rent is payable at the agreed time and place. Check state tenancy law.",
  ],
  repair: [
    "housing",
    "§108(f)",
    "Repair costs may be recoverable if the landlord had a duty to repair and failed to act after notice. Check local rules before deducting rent.",
  ],
  promise: [
    "contract",
    "§37",
    "Parties generally have to perform their promises unless excused by law. Check the signed terms and any overriding local rules.",
  ],
  change: [
    "contract",
    "§62",
    "Agreed changes can replace earlier obligations. Check which version both parties accepted before relying on a new term.",
  ],
  loss: [
    "contract",
    "§73",
    "Compensation for breach can cover foreseeable loss, subject to limits. Document actual costs and efforts to reduce them.",
  ],
  pay: [
    "labour",
    "§17",
    "Payment deadlines depend on the wage period and how employment ended. Check coverage and the applicable pay cycle.",
  ],
  deduct: [
    "labour",
    "§18",
    "Only permitted deductions can be made from covered wages. Ask payroll to identify the basis for each disputed entry.",
  ],
  wages: [
    "labour",
    "§45",
    "A designated authority can hear wage claims under the Code. Check which labour authority covers your workplace.",
  ],
  leave: [
    "osh",
    "§32",
    "Annual leave with wages depends on worker status, establishment coverage and days worked. State laws may also apply.",
  ],
  scam: [
    "cyber",
    "§66D",
    "Cheating by impersonating someone online can be an offence. Preserve the identity claimed and the payment request.",
  ],
  identity: [
    "cyber",
    "§66C",
    "Dishonest use of another person’s password or unique identifier can be an offence. A similar display name alone may be insufficient.",
  ],
  access: [
    "cyber",
    "§43",
    "Unauthorised access or copying of computer data can support a compensation claim. Preserve access alerts and account logs.",
  ],
  image: [
    "cyber",
    "§66E",
    "This provision concerns private body images captured or shared without consent in circumstances violating privacy. It does not cover every data leak.",
  ],
  platform: [
    "it",
    "r.3(2)",
    "Intermediaries must provide a grievance channel. Give the exact link and describe the harm so the platform can locate the material.",
  ],
  banking: [
    "newrbi",
    "2026",
    "For covered commercial banks, liability for unauthorised transactions depends on the facts and reporting time. Notify the bank immediately.",
  ],
  rates: [
    "patient",
    "Charter",
    "The charter supports access to published rates and an itemised bill. Check whether the facility is covered by local rules.",
  ],
  records: [
    "patient",
    "Charter",
    "The charter supports access to case papers and reports. Ask the records department how it verifies patient authorisation.",
  ],
  consent: [
    "patient",
    "Charter",
    "The charter supports informed consent before specified procedures. Ask about risks and alternatives. Emergency circumstances can differ.",
  ],
  shelter: [
    "dv",
    "§§17–19",
    "A woman facing domestic violence may seek protection and residence orders for a shared household. Ownership alone does not determine protection.",
  ],
  urgent: [
    "dv",
    "§§12,23",
    "A magistrate can grant interim relief in a domestic violence case. Ask a protection officer about urgent applications.",
  ],
  harass: [
    "posh",
    "§9",
    "A woman reporting workplace sexual harassment may approach the appropriate Internal or Local Committee. Check the filing deadline promptly.",
  ],
  private: [
    "posh",
    "§§11,16",
    "The workplace inquiry has confidentiality safeguards for complainants, respondents and witnesses. Avoid publishing case details.",
  ],
  failed: [
    "bank",
    "Annex",
    "Failed payment reversal deadlines and compensation depend on the payment system and failure type. Identify both before calculating a delay.",
  ],
  ombud: [
    "rbi",
    "2026",
    "Complain to the regulated entity first. The Ombudsman can review eligible unresolved complaints subject to response and filing deadlines.",
  ],
  equal: [
    "constitution",
    "Art.14",
    "The State must treat people equally before the law. Identify the public authority and how it treated comparable cases.",
  ],
  liberty: [
    "constitution",
    "Art.21",
    "The State cannot deprive a person of life or personal liberty except through a procedure established by law.",
  ],
  speech: [
    "constitution",
    "Art.19(1)(a),19(2)",
    "Citizens have freedom of expression subject to specified reasonable restrictions. A private platform rule raises a different issue.",
  ],
  writ: [
    "constitution",
    "Art.226",
    "A High Court can grant relief against certain unlawful public actions. Ask a lawyer whether another remedy should be used first.",
  ],
  arrest: [
    "constitution",
    "Art.22(1)–(3)",
    "Ordinary arrest safeguards include knowing the grounds and consulting a lawyer. Exceptions include preventive detention, which has separate safeguards.",
  ],
  lawyer: [
    "bnss",
    "§§38,47–48",
    "An arrested person may meet an advocate during interrogation, though not throughout it. Ask who has been informed of the arrest.",
  ],
  search: [
    "bnss",
    "§103",
    "For searches under this procedure, an occupant or representative may attend and receive a copy of the seizure list.",
  ],
  video: [
    "bnss",
    "§105",
    "Covered searches and seizures require audiovisual recording by officials. Note who conducted the search and what was taken.",
  ],
  fir: [
    "bnss",
    "§173(1)–(2)",
    "Information about a cognizable offence can be given regardless of territorial jurisdiction. The informant or victim can get a free copy when recorded.",
  ],
  refusal: [
    "bnss",
    "§173(4)",
    "If police refuse to record a cognizable complaint, send the substance in writing by post to the Superintendent of Police. A magistrate may be approached if that fails.",
  ],
  notice: [
    "bnss",
    "§35(3)–(5)",
    "Where arrest is unnecessary under this provision, police must issue a notice to appear. Compliance limits arrest unless reasons are recorded.",
  ],
  self: [
    "constitution",
    "Art.20(3)",
    "A person accused of a criminal offence cannot be compelled to testify against themselves. Seek advice about specific requests.",
  ],
  witness: [
    "evidence",
    "§55",
    "Oral evidence in court generally needs to be direct. Distinguish what you saw or heard yourself from what someone told you.",
  ],
  proof: [
    "evidence",
    "§§61–63",
    "Electronic records may be used in court subject to conditions. Preserve originals and ask about certification before filing copies.",
  ],
  protect: [
    "bnss",
    "§398",
    "States must prepare witness protection schemes. If threatened over a criminal case, ask about the local application process.",
  ],
  aid: [
    "aid",
    "§§12–13",
    "Women and children are among those eligible for legal services subject to statutory conditions. A helper does not automatically gain authority to act.",
  ],
  child: [
    "guardian",
    "§13",
    "When a child alleged to be in conflict with law is apprehended, police must inform the parent or guardian if they can be found.",
  ],
} as const;
type Provision = keyof typeof provisions;
const paths: Record<string, Provision[]> = {
  "Refund not received": ["refund", "seller", "claim"],
  "Damaged product": ["defect", "seller", "refund"],
  "Order not delivered": ["late", "seller", "claim"],
  "Hearing notice": ["panel", "proof", "appeal"],
  "Fee dispute": ["fees", "panel", "appeal"],
  "Campus grievance": ["panel", "fees", "appeal"],
  "Incorrect challan": ["camera", "fine", "proof"],
  "Traffic stop": ["papers", "digital", "fine"],
  "Payment status": ["fine", "proof", "camera"],
  "Deposit withheld": ["promise", "change", "loss"],
  "Repair request": ["repair", "promise", "loss"],
  "Rent dispute": ["lease", "change", "promise"],
  "Unpaid salary": ["pay", "deduct", "wages"],
  "Leave request": ["leave", "promise", "change"],
  "Contract question": ["promise", "change", "loss"],
  "Online fraud": ["banking", "scam", "ombud"],
  "Fake profile": ["identity", "platform", "scam"],
  "Privacy complaint": ["image", "access", "platform"],
  "Hospital bill": ["rates", "records", "service"],
  "Medical records": ["records", "consent", "service"],
  "Consent questions": ["consent", "records", "rates"],
  "Immediate safety": ["urgent", "shelter", "fir"],
  "Support services": ["shelter", "aid", "urgent"],
  "Report harassment": ["harass", "private", "fir"],
  "Failed transfer": ["failed", "service", "ombud"],
  "Bank charges": ["service", "promise", "ombud"],
  "Bank complaint": ["service", "proof", "ombud"],
  "Equal treatment": ["equal", "proof", "writ"],
  "Personal liberty": ["liberty", "arrest", "writ"],
  "Freedom of expression": ["speech", "proof", "writ"],
  "Arrest and custody": ["arrest", "lawyer", "liberty"],
  "Home search": ["search", "video", "proof"],
  "Police declined a complaint": ["fir", "proof", "refusal"],
  "Named in a police complaint": ["notice", "self", "lawyer"],
};
export function protections(issue: string, phase: number, role: number) {
  const path = paths[issue];
  const police =
    path.includes("lawyer") ||
    path.includes("search") ||
    path.includes("refusal");
  const extra: Provision[] =
    role === 2
      ? [police ? "protect" : "witness", "proof"]
      : role === 3
        ? [...(police ? ["child" as const] : []), "aid", "proof"]
        : role === 4
          ? police
            ? ["self", "arrest", "notice", "aid"]
            : issue === "Report harassment"
              ? ["private", "aid"]
              : ["proof", "aid"]
          : [];
  return Array.from(new Set([path[phase], ...extra, ...path])).map((id) => {
    const [source, section, summary] = provisions[id];
    const [title, url] = sources[source];
    return { id, title, url, section, summary };
  });
}
