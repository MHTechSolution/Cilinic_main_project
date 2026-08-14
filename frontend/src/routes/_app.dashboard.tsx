import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/layouts/AppShell";
import { StatCard } from "@/components/dashboard/StatCard";
import {
  CategoryPieChart,
  ExpiryTrendChart,
  LowStockTrendChart,
  MonthlyStockAddedChart,
} from "@/components/dashboard/Charts";
import { Button } from "@/components/ui/button";
import { useMedicineStore } from "@/lib/store/medicines";
import { useCategoryStore } from "@/lib/store/categories";
import { useAuditStore } from "@/lib/store/audit";
import { getExpiryStatus, getStockStatus } from "@/lib/utils/expiry";
import { formatDateTime } from "@/lib/utils/format";
import {
  Pill,
  AlertTriangle,
  CalendarX,
  Tags,
  Plus,
  Activity,
} from "lucide-react";
import { useHydrated } from "@/hooks/use-theme";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — MediCare" }] }),
  component: DashboardPage,
});

function DashboardPage() {
  const hydrated = useHydrated();
  const medicines = useMedicineStore((s) => s.medicines);
  const categories = useCategoryStore((s) => s.categories);
  const audit = useAuditStore((s) => s.entries);

  const active = medicines.filter((m) => m.status === "active");
  const low = active.filter((m) => getStockStatus(m) === "low").length;
  const expired = active.filter((m) => getExpiryStatus(m.expiryDate) === "expired").length;

  return (
    <AppShell title="Dashboard">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold">Welcome back</h2>
            <p className="text-sm text-muted-foreground">
              Here's your clinic's medicine inventory at a glance.
            </p>
          </div>
          <Button asChild size="lg">
            <Link to="/medicines/new">
              <Plus className="mr-2 h-4 w-4" /> Add Medicine
            </Link>
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total Medicines" value={hydrated ? active.length : "—"} icon={Pill} tone="primary" />
          <StatCard label="Low Stock" value={hydrated ? low : "—"} icon={AlertTriangle} tone="warning" hint="Below minimum level" />
          <StatCard label="Expired" value={hydrated ? expired : "—"} icon={CalendarX} tone="destructive" hint="Past expiry date" />
          <StatCard label="Categories" value={hydrated ? categories.length : "—"} icon={Tags} tone="success" />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <MonthlyStockAddedChart />
          <ExpiryTrendChart />
          <LowStockTrendChart />
          <CategoryPieChart />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border bg-card p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-semibold">Recent Activity</h3>
            </div>
            {audit.length === 0 ? (
              <p className="text-sm text-muted-foreground">No activity yet.</p>
            ) : (
              <ul className="divide-y">
                {audit.slice(0, 6).map((a) => (
                  <li key={a.id} className="flex items-center justify-between py-2 text-sm">
                    <div>
                      <span className="font-medium capitalize">{a.actor}</span>{" "}
                      <span className="text-muted-foreground">{a.action.replace("_", " ")}</span>{" "}
                      <span className="font-medium">{a.entityName}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{formatDateTime(a.timestamp)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-xl border bg-card p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <CalendarX className="h-4 w-4 text-warning-foreground" />
              <h3 className="text-sm font-semibold">Expiring Soon</h3>
            </div>
            {(() => {
              const list = active
                .filter((m) => getExpiryStatus(m.expiryDate) === "expiring-soon")
                .slice(0, 6);
              if (list.length === 0)
                return <p className="text-sm text-muted-foreground">No medicines expiring soon.</p>;
              return (
                <ul className="divide-y">
                  {list.map((m) => (
                    <li key={m.id} className="flex items-center justify-between py-2 text-sm">
                      <Link to="/medicines/$id" params={{ id: m.id }} className="font-medium hover:underline">
                        {m.name}
                      </Link>
                      <span className="text-xs text-muted-foreground">Batch {m.batchNumber}</span>
                    </li>
                  ))}
                </ul>
              );
            })()}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
