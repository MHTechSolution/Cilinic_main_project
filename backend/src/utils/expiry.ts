export type ExpiryStatus = "Expired" | "Expiring Soon" | "Valid";
export type StockStatus = "Low Stock" | "Out of Stock" | "In Stock";

/**
 * Expired: expiryDate is in the past.
 * Expiring Soon: expiryDate falls within `warningDays` from now.
 * Valid: everything else.
 */
export function getExpiryStatus(expiryDate: Date, warningDays: number, now: Date = new Date()): ExpiryStatus {
  const msPerDay = 24 * 60 * 60 * 1000;
  const daysUntilExpiry = Math.ceil((expiryDate.getTime() - now.getTime()) / msPerDay);

  if (daysUntilExpiry < 0) return "Expired";
  if (daysUntilExpiry <= warningDays) return "Expiring Soon";
  return "Valid";
}

/**
 * Out of Stock: quantity is 0.
 * Low Stock: quantity is below the configured minimum (but not zero).
 * In Stock: quantity meets or exceeds the minimum.
 */
export function getStockStatus(stockQuantity: number, minimumStock: number): StockStatus {
  if (stockQuantity <= 0) return "Out of Stock";
  if (stockQuantity < minimumStock) return "Low Stock";
  return "In Stock";
}
