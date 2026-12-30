const labels = [
  [
    "Deadline",
    "Due date",
    "Date",
    "Within",
    "Before",
    "Working days",
    "Days",
    "Hours",
    "Weeks",
    "Months",
  ],
  ["Amount", "Fee", "Payment", "Refund", "Penalty"],
  [
    "Submit",
    "Required",
    "Must",
    "Respond",
    "Provide",
    "Pay",
    "Attend",
    "Send",
    "Please",
  ],
];
const expressions = [
  /\b(?:deadlines?|due(?: date)?|within|before|by (?=\d)|(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)(?=\s+\d)|(?<!\d\.)\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*|\d+[- ](?:working |business )?(?:days?|weeks?|months?|hours?))\b|\p{N}{1,4}[/.-]\p{N}{1,2}[/.-]\p{N}{1,4}|\p{N}{1,2}:\p{N}{2}(?:\s?[ap]m)?|समय सीमा|अंतिम तिथि|दिनों?|तारीख|तक\b|లోపు|తేదీ|రోజులు|ದಿನಗಳ|தேதி|நாட்கள்|তারিখ/iu,
  /(?:₹|\$|\b(?:rs\b\.?|inr\b)\s*)(?:\s*\p{N}[\p{N},]*(?:\.\p{N}+)?)?|\b(?:amounts?|fees?|charges?|refunds?|payments?|penalty|balance|rupees?)\b|राशि|शुल्क|रुपये|भुगतान|రుసుము|ರೂಪಾಯಿ|கட்டணம்|টাকা/iu,
  /\b(?:must|requires?|required|respond|submit|shall|provide|appear|attend|reply|please|pay|send|return|sign|attach|upload)\b|कृपया|जमा करें|करना होगा|भेजें|చేయండి|ಸಲ್ಲಿಸಿ|சமர்ப்பிக்க|জমা/iu,
];
export function patterns(tr: (s: string) => string) {
  return labels.map((words, i) => {
    const extra = words
      .map(tr)
      .filter((s, j) => s !== words[j] && s.length > 1)
      .map((s) => s.replace(/[.*+?^$()|[\]\\]/g, "\\$&"));
    return new RegExp([expressions[i].source, ...extra].join("|"), "iu");
  });
}
export function sentences(text: string) {
  return [
    ...new Set(
      text
        .split(
          /(?:[•●▪◦\n;]|(?<=[!?।۔])\s*|(?<!\bRs)(?<!\bDr)\.(?:\s+|$))\s*/iu,
        )
        .map((x) => x.trim())
        .filter(Boolean),
    ),
  ];
}
export function excerpts(lines: string[], pattern: RegExp) {
  const matches = new Set<string>();
  for (const line of lines) {
    const match = pattern.exec(line);
    if (!match) continue;
    let start = Math.max(0, match.index - 70);
    if (start) start = line.lastIndexOf(" ", start) + 1 || start;
    if (match.index - start > 110) start = match.index - 70;
    const end =
      line.length - start <= 210
        ? line.length
        : Math.max(start + 165, line.lastIndexOf(" ", start + 210));
    matches.add(
      (start ? "…" : "") +
        line.slice(start, end) +
        (end < line.length ? "…" : ""),
    );
  }
  return [...matches];
}

export function preservesNumbers(source: string, result: string) {
  const numbers = (v: string) =>
    (v.match(/\p{N}+(?:[.,:/-]\p{N}+)*/gu) || []).sort().join("|");
  return Boolean(result?.trim()) && numbers(source) === numbers(result);
}

export function documentParts(text: string) {
  return text.split(/(\r?\n+|(?<=[.!?])[^\S\n]+|[•▪])/u).flatMap((part) => {
    const result: string[] = [];
    while (part.length > 240) {
      const boundary = part.lastIndexOf(" ", 240);
      const cut = boundary > 100 ? boundary : 240;
      result.push(part.slice(0, cut));
      part = part.slice(cut);
    }
    result.push(part);
    return result;
  });
}
