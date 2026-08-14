const CODE_PREFIX = "MED-";
const CODE_PAD_LENGTH = 6;

/**
 * Given the most recent existing medicine code (or null if none exist yet),
 * produce the next sequential code: MED-000001, MED-000002, ...
 */
export function nextMedicineCode(lastCode: string | null): string {
  if (!lastCode) return `${CODE_PREFIX}${"1".padStart(CODE_PAD_LENGTH, "0")}`;

  const match = lastCode.match(/(\d+)$/);
  const lastNumber = match ? parseInt(match[1], 10) : 0;
  const nextNumber = lastNumber + 1;

  return `${CODE_PREFIX}${String(nextNumber).padStart(CODE_PAD_LENGTH, "0")}`;
}
