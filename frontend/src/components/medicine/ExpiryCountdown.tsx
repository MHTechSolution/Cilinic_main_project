import { cn } from "@/lib/utils";
import { expiryCountdownLabel, getExpiryStatus } from "@/lib/utils/expiry";

export function ExpiryCountdown({
  date,
  className,
}: {
  date: string;
  className?: string;
}) {
  const status = getExpiryStatus(date);
  const label = expiryCountdownLabel(date);
  const styles =
    status === "expired"
      ? "bg-destructive/10 text-destructive border-destructive/30"
      : status === "expiring-soon"
        ? "bg-warning/15 text-warning-foreground border-warning/40"
        : "bg-muted text-muted-foreground border-transparent";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium",
        styles,
        className,
      )}
    >
      {status === "expired" ? "🔴" : status === "expiring-soon" ? "🟡" : "🟢"} {label}
    </span>
  );
}
