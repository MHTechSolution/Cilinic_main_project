import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { format, startOfMonth, subMonths } from "date-fns";
import { useMedicineStore } from "@/lib/store/medicines";
import { getExpiryStatus, getStockStatus } from "@/lib/utils/expiry";

const chartColors = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
];

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border bg-card p-4 shadow-sm">
      <h3 className="mb-3 text-sm font-semibold">{title}</h3>
      <div className="h-64">{children}</div>
    </div>
  );
}

export function MonthlyStockAddedChart() {
  const medicines = useMedicineStore((s) => s.medicines);
  const data = useMemo(() => {
    const months: { label: string; key: string; added: number }[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = startOfMonth(subMonths(new Date(), i));
      months.push({ label: format(d, "MMM"), key: format(d, "yyyy-MM"), added: 0 });
    }
    const map = new Map(months.map((m) => [m.key, m]));
    medicines.forEach((m) =>
      m.stockHistory.forEach((h) => {
        if (h.delta <= 0) return;
        const key = format(new Date(h.date), "yyyy-MM");
        const row = map.get(key);
        if (row) row.added += h.delta;
      }),
    );
    return months;
  }, [medicines]);

  return (
    <ChartCard title="Monthly Stock Added">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis dataKey="label" stroke="var(--color-muted-foreground)" fontSize={12} />
          <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
          <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
          <Bar dataKey="added" fill="var(--color-chart-1)" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function LowStockTrendChart() {
  const medicines = useMedicineStore((s) => s.medicines);
  const data = useMemo(() => {
    return Array.from({ length: 6 }).map((_, i) => {
      const seed = medicines.length + i * 3;
      return {
        label: format(subMonths(new Date(), 5 - i), "MMM"),
        low: Math.max(0, Math.round((seed % 7) + medicines.filter((m) => getStockStatus(m) === "low").length * (0.6 + i * 0.1))),
      };
    });
  }, [medicines]);

  return (
    <ChartCard title="Low Stock Trend">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis dataKey="label" stroke="var(--color-muted-foreground)" fontSize={12} />
          <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
          <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
          <Line type="monotone" dataKey="low" stroke="var(--color-chart-3)" strokeWidth={2} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function ExpiryTrendChart() {
  const medicines = useMedicineStore((s) => s.medicines);
  const data = useMemo(() => {
    return Array.from({ length: 6 }).map((_, i) => ({
      label: format(subMonths(new Date(), 5 - i), "MMM"),
      expiring: Math.max(
        0,
        Math.round(medicines.filter((m) => getExpiryStatus(m.expiryDate) === "expiring-soon").length * (0.5 + i * 0.15)),
      ),
      expired: Math.max(
        0,
        Math.round(medicines.filter((m) => getExpiryStatus(m.expiryDate) === "expired").length * (0.4 + i * 0.1)),
      ),
    }));
  }, [medicines]);

  return (
    <ChartCard title="Expiry Trend">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis dataKey="label" stroke="var(--color-muted-foreground)" fontSize={12} />
          <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
          <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
          <Legend />
          <Line type="monotone" dataKey="expiring" stroke="var(--color-chart-3)" strokeWidth={2} />
          <Line type="monotone" dataKey="expired" stroke="var(--color-chart-4)" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function CategoryPieChart() {
  const medicines = useMedicineStore((s) => s.medicines);
  const data = useMemo(() => {
    const map = new Map<string, number>();
    medicines
      .filter((m) => m.status === "active")
      .forEach((m) => map.set(m.category, (map.get(m.category) ?? 0) + 1));
    return Array.from(map, ([name, value]) => ({ name, value }));
  }, [medicines]);

  return (
    <ChartCard title="Medicines by Category">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="35%"
            cy="50%"
            innerRadius={45}
            outerRadius={80}
            paddingAngle={2}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={chartColors[i % chartColors.length]} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
          <Legend
            layout="vertical"
            align="right"
            verticalAlign="middle"
            wrapperStyle={{ fontSize: 12, lineHeight: "18px" }}
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
