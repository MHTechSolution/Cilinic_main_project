import { cn } from "@/lib/utils";
import type { Medicine } from "@/lib/types";
import { getExpiryStatus, getStockStatus } from "@/lib/utils/expiry";

export function StatusBadge({ medicine }: { medicine: Medicine }) {
  const expiry = getExpiryStatus(medicine.expiryDate);
  const stock = getStockStatus(medicine);

  if (medicine.status === "archived")
    return <Chip className="bg-muted text-muted-foreground">Archived</Chip>;
  if (expiry === "expired")
    return <Chip className="bg-destructive/10 text-destructive">🔴 Expired</Chip>;
  if (stock === "out") return <Chip className="bg-muted text-muted-foreground">Out of Stock</Chip>;
  if (stock === "low")
    return <Chip className="bg-warning/15 text-warning-foreground">⚠ Low Stock</Chip>;
  if (expiry === "expiring-soon")
    return <Chip className="bg-warning/15 text-warning-foreground">🟡 Expiring Soon</Chip>;
  return <Chip className="bg-success/15 text-success-foreground">In Stock</Chip>;
}

function Chip({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        className,
      )}
    >
      {children}
    </span>
  );
}
