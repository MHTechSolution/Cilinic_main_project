import { differenceInCalendarDays, differenceInCalendarMonths } from "date-fns";
import type { Medicine } from "../types";

export type ExpiryStatus = "expired" | "expiring-soon" | "ok";
export type StockStatus = "out" | "low" | "ok";

export function getExpiryStatus(expiryDate: string, now = new Date()): ExpiryStatus {
  const days = differenceInCalendarDays(new Date(expiryDate), now);
  if (days < 0) return "expired";
  if (days <= 30) return "expiring-soon";
  return "ok";
}

export function getStockStatus(m: Pick<Medicine, "quantity" | "minStockLevel">): StockStatus {
  if (m.quantity <= 0) return "out";
  if (m.quantity < m.minStockLevel) return "low";
  return "ok";
}

export function expiryCountdownLabel(expiryDate: string, now = new Date()): string {
  const d = new Date(expiryDate);
  const days = differenceInCalendarDays(d, now);
  if (days < 0) {
    const n = Math.abs(days);
    return `Expired ${n} Day${n === 1 ? "" : "s"} Ago`;
  }
  if (days === 0) return "Expires Today";
  if (days <= 60) return `Expires in ${days} Day${days === 1 ? "" : "s"}`;
  const months = differenceInCalendarMonths(d, now);
  if (months < 12) return `Expires in ${months} Month${months === 1 ? "" : "s"}`;
  const years = Math.floor(months / 12);
  return `Expires in ${years} Year${years === 1 ? "" : "s"}`;
}
