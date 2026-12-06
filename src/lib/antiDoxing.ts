export interface SafetyCheckResult {
  safe: boolean;
  reasons: string[];
  sanitized: string;
}

const PATTERNS: Array<{ label: string; regex: RegExp; replacement: string }> = [
  {
    label: "Penyebutan nama perusahaan (PT/CV/Tbk)",
    regex: /\b(PT\.?|CV\.?|Tbk\.?)\s+[A-Z][a-zA-Z0-9\s]{2,35}/g,
    replacement: "[Perusahaan Disamarkan]",
  },
  {
    label: "Nomor telepon atau WhatsApp pribadi",
    regex: /(\+62|62|08)[0-9\s-]{8,14}/g,
    replacement: "[Kontak Disamarkan]",
  },
  {
    label: "Alamat email pribadi",
    regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,
    replacement: "[Email Disamarkan]",
  },
  {
    label: "Kata berisiko pencemaran nama baik (UU ITE)",
    regex: /\b(penipu|maling|korupsi|bangsat|anjing|tolol|bodoh|scammer)\b/gi,
    replacement: "[Disensor]",
  },
];

export function stripHtmlTags(input: string): string {
  return input.replace(/<[^>]*>?/gm, "").trim();
}

export function checkAndSanitizeText(raw: string): SafetyCheckResult {
  const cleaned = stripHtmlTags(raw);
  const reasons: string[] = [];
  let sanitized = cleaned;

  for (const rule of PATTERNS) {
    rule.regex.lastIndex = 0;
    if (rule.regex.test(cleaned)) {
      reasons.push(rule.label);
      rule.regex.lastIndex = 0;
      sanitized = sanitized.replace(rule.regex, rule.replacement);
    }
    rule.regex.lastIndex = 0;
  }

  return {
    safe: reasons.length === 0,
    reasons,
    sanitized,
  };
}
