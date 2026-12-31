// Excerpt from DermaLens. (c) 2026 Necati Mehmet Yerdelen. All rights reserved.
// For portfolio review only.
/** Virgülle ayırır; parantez içindeki ve "1,2-Hexanediol" gibi rakamlar arasındaki virgülleri korur. */
export function splitInciText(text: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let current = "";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i] as string;
    if (ch === "(" || ch === "[") depth++;
    if (ch === ")" || ch === "]") depth = Math.max(0, depth - 1);
    const betweenDigits = /\d/.test(text[i - 1] ?? "") && /\d/.test(text[i + 1] ?? "");
    if (ch === "," && depth === 0 && !betweenDigits) {
      out.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  out.push(current);
  return out.map((s) => s.replace(/\s+/g, " ").replace(/^[\s.;]+|[\s.;]+$/g, "")).filter((s) => s.length > 0);
}

export interface ParsedInciText {
  rawInciList: string[];
  mayContainList: string[];
}

/** Baştaki "Ingredients:" başlığını atar, "May contain / +/-" bölümünü ayırır. */
export function parseInciText(text: string): ParsedInciText {
  const body = text.replace(/^\s*(ingredients|inci|içindekiler|bileşenler|composition)\s*[:：]\s*/i, "");
  const [main = "", mayContain = ""] = body.split(/\[?\s*(?:may contain|\+\/-)\s*:?/i, 2);
  return { rawInciList: splitInciText(main), mayContainList: splitInciText(mayContain.replace(/\]\s*$/, "")) };
}
