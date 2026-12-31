# 🧴 DermaLens

Takes a photo of a cosmetic product's ingredient label and explains, in plain language, whether it suits the user's skin, allergies and current routine. Web app and Android app by SHEVODESIGN LTD.

**Live:** [dermalens.shevodesign.org](https://dermalens.shevodesign.org) (in Turkish)

> This is a **showcase repository**: product overview, architecture and selected code. The full source code is private. I am happy to walk through it in an interview.

## ✨ What It Does

- **Label and leaflet scanner:** reads ingredient lists from photos and matches them with a dictionary of 420+ ingredients
- **Barcode lookup:** finds products through Open Beauty Facts and a cached catalogue
- **Personal score out of 100:** based on skin type, goals and allergens
- **Cabinet and routine planner:** tracks opened products and builds a weekly plan that keeps conflicting actives apart
- **Product comparison and Q&A** on each report

DermaLens is informational and does not give medical diagnosis or treatment.

## 🏗 Architecture

```mermaid
flowchart LR
  A[Web and Android app<br/>Next.js, Capacitor] --> B[Next.js API routes]
  B --> C[Claude Vision API<br/>label reading]
  C --> D[Ingredient matching<br/>PostgreSQL, pgvector]
  D --> E[Rule-based scoring]
  E --> F[Claude API<br/>plain-language report]
  B --> G[(Supabase<br/>auth and user data)]
```

## 🧠 Engineering Highlights

- **AI reads and explains, rules decide:** scores and ingredient conflicts come from fixed, testable rules, so the same label gets the same score
- **Privacy by design:** face photos used for profile suggestions are never stored, and every user can access only their own data
- **Cost control:** AI quotas per user and an admin switch that can pause AI features
- **Tested:** 200+ automated tests

## 📐 Selected Code

| File | What it shows |
|---|---|
| [split-inci.ts](samples/split-inci.ts) | Splits ingredient lists correctly, including names with commas such as "1,2-Hexanediol" and nested brackets |
| [split-inci.test.ts](samples/split-inci.test.ts) | Table-driven tests for the parser |
| [pao.ts](samples/pao.ts) | Shelf life after opening, with date arithmetic that is safe across time zones and month ends |

## 🛠 Tech Stack

Next.js · React · TypeScript · Tailwind CSS · Supabase (PostgreSQL, pgvector) · Capacitor · Claude API · Zod · Vitest · Docker

## © License

Copyright © 2026 Necati Mehmet Yerdelen. **All rights reserved.** See [LICENSE](LICENSE). Published for portfolio review only.
