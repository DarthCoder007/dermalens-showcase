// Excerpt from DermaLens. (c) 2026 Necati Mehmet Yerdelen. All rights reserved.
// For portfolio review only.
/**
 * PAO (açıldıktan sonra kullanım süresi) tarih yardımcıları.
 * Tarihler saat bilgisi olmadan "YYYY-MM-DD" olarak taşınır; hesaplar UTC'de yapılır,
 * böylece sunucu ve cihaz saat dilimi sonucu bir gün kaydıramaz.
 */
const DAY_MS = 86_400_000;
const AVG_MONTH_DAYS = 30.44;
/** "Bugün"ün hangi saat dilimine göre belirlendiği (Vercel sunucuları UTC'de çalışır). */
const APP_TIME_ZONE = "Europe/Istanbul";

const toUtc = (isoDate: string) => new Date(`${isoDate}T00:00:00Z`);

export function todayIso(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: APP_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** 0 = Pazartesi … 6 = Pazar */
export const weekdayIndex = (isoDate: string) => (toUtc(isoDate).getUTCDay() + 6) % 7;

/**
 * products.expires_at (generated kolon) ile aynı sonucu verir:
 * gün hedef ayda yoksa ayın son gününe çekilir (31 Ocak + 1 ay = 28/29 Şubat).
 */
export function addMonths(isoDate: string, months: number): string {
  const date = toUtc(isoDate);
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + months);
  const lastDay = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
  date.setUTCDate(Math.min(day, lastDay));
  return date.toISOString().slice(0, 10);
}

export function daysBetween(from: string, to: string): number {
  return Math.round((toUtc(to).getTime() - toUtc(from).getTime()) / DAY_MS);
}

export function formatDateTr(isoDate: string, month: "long" | "short" = "long"): string {
  return toUtc(isoDate).toLocaleDateString("tr-TR", {
    day: "numeric",
    month,
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Örn. "~6 ay kaldı", "12 gün kaldı", "bugün son gün", "3 gün önce doldu" */
export function formatRemaining(daysLeft: number): string {
  if (daysLeft < 0) return `${-daysLeft} gün önce doldu`;
  if (daysLeft === 0) return "bugün son gün";
  if (daysLeft < 60) return `${daysLeft} gün kaldı`;
  return `~${Math.round(daysLeft / AVG_MONTH_DAYS)} ay kaldı`;
}

/** Son kullanıma bu kadar gün (dahil) kala ürün "yaklaşıyor" sayılır. */
export const PAO_WARNING_DAYS = 30;

interface Expirable {
  id: string;
  expiry: { label: string; daysLeft: number } | null;
}
export type PaoReminder<T extends Expirable> = T & { expiry: NonNullable<T["expiry"]> };

/** Süresi dolmuş veya 30 gün içinde dolacak ürünler; en acili önce. */
export function selectPaoReminders<T extends Expirable>(items: readonly T[]): PaoReminder<T>[] {
  return items
    .filter((i): i is PaoReminder<T> => i.expiry !== null && i.expiry.daysLeft <= PAO_WARNING_DAYS)
    .sort((a, b) => a.expiry.daysLeft - b.expiry.daysLeft);
}

/**
 * Kapatılan hatırlatmanın anahtarı. Tarih değişince veya ürünün süresi dolunca anahtar da değişir;
 * böylece "yaklaşıyor" uyarısını kapatan kullanıcı "doldu" uyarısını yine görür.
 */
export function paoReminderKey({ id, expiry }: PaoReminder<Expirable>): string {
  return `${id}|${expiry.label}|${expiry.daysLeft < 0 ? "expired" : "soon"}`;
}
