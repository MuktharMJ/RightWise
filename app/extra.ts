export const extra = [
  {
    key: "care",
    title: "Healthcare",
    color: "#ffdfdf",
    name: "Charter of Patients’ Rights",
    url: "https://clinicalestablishments.mohfw.gov.in/sites/default/files/2023-06/3181.pdf",
    hint: "Hospital bills, records and consent",
    issues: ["Hospital bill", "Medical records", "Consent questions"],
    proof: ["Visit date", "Bill or discharge summary", "Earlier requests"],
    questions: [
      "Which part of the visit needs clarification?",
      "What has the hospital said?",
    ],
    goal: "Request clarification from the hospital",
  },
  {
    key: "safety",
    title: "Women’s safety",
    color: "#ffebcd",
    name: "Ministry of Women and Child Development",
    url: "https://wcd.gov.in/women/help",
    hint: "Support, safety planning and reporting",
    issues: ["Immediate safety", "Support services", "Report harassment"],
    proof: [
      "Trusted contact",
      "Relevant dates if safe to record",
      "Support reference",
    ],
    questions: [
      "What support would you like?",
      "How can someone safely respond?",
    ],
    goal: "Request confidential support",
  },
  {
    key: "bank",
    title: "Banking",
    color: "#e8f3dc",
    name: "RBI Complaint Management System",
    url: "https://cms.rbi.org.in/",
    hint: "Failed transfers, fees and bank complaints",
    issues: ["Failed transfer", "Bank charges", "Bank complaint"],
    proof: ["Transaction date", "Redacted statement", "Bank complaint number"],
    questions: [
      "What happened to the payment or account?",
      "What response did your bank give?",
    ],
    goal: "Ask the bank to review the transaction",
  },
  {
    key: "book",
    title: "Constitutional rights",
    color: "#d8f2f9",
    name: "Constitution of India",
    url: "https://www.legislative.gov.in/constitution-of-india/",
    hint: "Equality, liberty and fundamental rights",
    issues: ["Equal treatment", "Personal liberty", "Freedom of expression"],
    proof: ["Relevant policy", "Dates and decisions", "Correspondence"],
    questions: [
      "Which action or decision concerns you?",
      "Which authority was involved?",
    ],
    goal: "Request written reasons for the decision",
  },
];
export const additionalTips = {
  care: [
    "Ask the billing office for an itemised bill. Compare each entry with the estimate.",
    "Specify the visit and records needed. Ask how to collect them privately.",
    "Ask the treating team to explain the proposed procedure, alternatives and risks in a language you understand.",
  ],
  safety: [
    "If there is immediate danger, call 112. Prioritise getting help over filling in this form.",
    "Call 181 for women’s support. Ask about local support options and safe ways to communicate.",
    "Only save messages if safe. Consider asking a trusted support service about reporting options.",
  ],
  bank: [
    "Check whether the amount was debited. Contact your bank through its official support channel with the transaction reference.",
    "Compare the deduction with the published fee schedule and ask for a breakdown.",
    "Keep your bank complaint number. Check the RBI portal for eligibility before escalating.",
  ],
  book: [
    "Read Article 14 and record how the authority treated comparable cases. Seek qualified advice about applicability.",
    "Review Article 21. Contact legal aid on 15100 for help understanding how protections apply.",
    "Read Article 19 alongside its restrictions. Keep the exact wording of any notice.",
  ],
};
export const phases = ["Right now", "Prepare", "After an incident"];
export const guides: Record<string, string[]> = {
  shop: [
    "Check the order status and save the seller’s response.",
    "Read the return terms and keep your receipt.",
    "Record the complaint reference and follow up in writing.",
  ],
  cap: [
    "Check who issued the notice and when the hearing is scheduled.",
    "Read the campus policy and prepare questions.",
    "Ask for the decision and review process in writing.",
  ],
  car: [
    "Stay calm. Ask what the stop is about and check any notice you receive.",
    "Review your driving documents and official challan portal.",
    "Record the time, location and reference number.",
  ],
  house: [
    "Check the agreement before responding to a demand.",
    "Keep a dated record of the property condition.",
    "Ask for deductions and next steps in writing.",
  ],
  bag: [
    "Ask for a written explanation of the decision.",
    "Review employment terms, payslips and leave records.",
    "Save correspondence and request a response from HR.",
  ],
  shield: [
    "For financial cyber fraud, contact your bank and call 1930 promptly.",
    "Use a unique password and turn on two-step verification.",
    "Save a report reference and follow up through the official portal.",
  ],
  care: [
    "Ask for the duty officer. Call 112 in an emergency.",
    "Ask about consent, the cost estimate and how to request records.",
    "Check the itemised bill and request copies of records.",
  ],
  safety: [
    "For immediate danger call 112. Seek help from a safe place.",
    "Choose a trusted contact and a safe way to reach them.",
    "Contact 181 for support and local referral options.",
  ],
  bank: [
    "Contact your bank using its official number. Never share a PIN or OTP.",
    "Check transaction limits and keep bank support details handy.",
    "Ask for the bank’s complaint reference and track its response.",
  ],
  book: [
    "Note which authority is involved. Contact legal aid if needed.",
    "Check the wording of the relevant fundamental right in Part III.",
    "Write a factual timeline and ask a professional about next steps.",
  ],
};
export const hindi: Record<string, string[]> = {
  shop: [
    "उपभोक्ता अधिकार",
    "ऑर्डर की स्थिति और विक्रेता का जवाब जाँचें।",
    "रसीद और वापसी की शर्तें रखें।",
    "शिकायत संख्या से स्थिति पूछें।",
  ],
  cap: [
    "छात्र अधिकार",
    "नोटिस और सुनवाई की तारीख जाँचें।",
    "संस्थान के नियम पढ़ें।",
    "लिखित निर्णय और अपील की प्रक्रिया माँगें।",
  ],
  car: [
    "पुलिस और यातायात",
    "शांत रहें और रोकने का कारण पूछें।",
    "वाहन के कागज़ जाँचें।",
    "समय, स्थान और चालान संख्या लिखें।",
  ],
  house: [
    "किरायेदारी",
    "किराये का समझौता जाँचें।",
    "घर की स्थिति का रिकॉर्ड रखें।",
    "कटौती का लिखित विवरण माँगें।",
  ],
  bag: [
    "कार्यस्थल",
    "निर्णय का लिखित कारण पूछें।",
    "अनुबंध और वेतन पर्ची जाँचें।",
    "मानव संसाधन विभाग से जवाब माँगें।",
  ],
  shield: [
    "डिजिटल सुरक्षा",
    "वित्तीय साइबर धोखाधड़ी पर बैंक और 1930 से संपर्क करें।",
    "दो चरणों वाला सत्यापन चालू करें।",
    "रिपोर्ट संख्या सुरक्षित रखें।",
  ],
  care: [
    "स्वास्थ्य",
    "आपातकाल में 112 पर कॉल करें।",
    "अनुमानित खर्च पूछें।",
    "बिल और रिकॉर्ड की प्रतियाँ माँगें।",
  ],
  safety: [
    "महिला सुरक्षा",
    "खतरे में 112 पर कॉल करें।",
    "भरोसेमंद व्यक्ति से बात करें।",
    "सहायता के लिए 181 पर कॉल करें।",
  ],
  bank: [
    "बैंकिंग",
    "बैंक से संपर्क करें। ओटीपी न बताएँ।",
    "बैंक का आधिकारिक नंबर रखें।",
    "शिकायत की स्थिति जाँचें।",
  ],
  book: [
    "संवैधानिक अधिकार",
    "ज़रूरत पर कानूनी सहायता लें।",
    "संविधान का भाग तीन पढ़ें।",
    "घटनाओं का क्रम लिखें।",
  ],
};
