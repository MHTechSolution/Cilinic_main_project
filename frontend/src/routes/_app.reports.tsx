import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layouts/AppShell";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatCard } from "@/components/dashboard/StatCard";
import {
  CategoryPieChart,
  ExpiryTrendChart,
  LowStockTrendChart,
  MonthlyStockAddedChart,
} from "@/components/dashboard/Charts";
import { useMedicineStore } from "@/lib/store/medicines";
import { useSupplierStore } from "@/lib/store/suppliers";
import { getExpiryStatus, getStockStatus } from "@/lib/utils/expiry";
import { ExportMenu } from "@/components/common/ExportMenu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency, formatDate } from "@/lib/utils/format";
import { AlertTriangle, CalendarX, Package, Truck, TrendingUp } from "lucide-react";
import { StatusBadge } from "@/components/medicine/StatusBadge";

export const Route = createFileRoute("/_app/reports")({
  head: () => ({ meta: [{ title: "Reports — MediCare" }] }),
  component: ReportsPage,
});

function ReportsPage() {
  const allMedicines = useMedicineStore((s) => s.medicines);
  const medicines = allMedicines.filter((m) => m.status === "active");
  const suppliers = useSupplierStore((s) => s.suppliers);

  const low = medicines.filter((m) => getStockStatus(m) === "low" || getStockStatus(m) === "out");
  const expired = medicines.filter((m) => getExpiryStatus(m.expiryDate) === "expired");
  const inventoryValue = medicines.reduce((sum, m) => sum + m.quantity * m.purchasePrice, 0);
  const retailValue = medicines.reduce((sum, m) => sum + m.quantity * m.sellingPrice, 0);

  return (
    <AppShell title="Reports">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold">Reports</h2>
            <p className="text-sm text-muted-foreground">Inventory insights and exports.</p>
          </div>
          <ExportMenu />
        </div>

        <Tabs defaultValue="inventory">
          <TabsList>
            <TabsTrigger value="inventory">Inventory</TabsTrigger>
            <TabsTrigger value="low">Low Stock</TabsTrigger>
            <TabsTrigger value="expired">Expired</TabsTrigger>
            <TabsTrigger value="supplier">Supplier</TabsTrigger>
            <TabsTrigger value="summary">Summary</TabsTrigger>
          </TabsList>

          <TabsContent value="inventory" className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard label="Total Items" value={medicines.length} icon={Package} tone="primary" />
              <StatCard label="Low / Out" value={low.length} icon={AlertTriangle} tone="warning" />
              <StatCard label="Expired" value={expired.length} icon={CalendarX} tone="destructive" />
              <StatCard label="Inventory Value" value={formatCurrency(inventoryValue)} icon={TrendingUp} tone="success" />
            </div>
            <ReportTable items={medicines} />
          </TabsContent>

          <TabsContent value="low" className="space-y-4">
            <ReportTable items={low} />
          </TabsContent>

          <TabsContent value="expired" className="space-y-4">
            <ReportTable items={expired} />
          </TabsContent>

          <TabsContent value="supplier" className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <StatCard label="Suppliers" value={suppliers.length} icon={Truck} tone="primary" />
            </div>
            <div className="rounded-xl border bg-card shadow-sm">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Supplier</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Medicines Supplied</TableHead>
                    <TableHead>Contact</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {suppliers.map((s) => (
                    <TableRow key={s.id}>
                      <TableCell className="font-medium">{s.name}</TableCell>
                      <TableCell>{s.company}</TableCell>
                      <TableCell>{medicines.filter((m) => m.supplierId === s.id).length}</TableCell>
                      <TableCell>{s.phone}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="summary" className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard label="Inventory Value" value={formatCurrency(inventoryValue)} icon={TrendingUp} tone="primary" />
              <StatCard label="Retail Value" value={formatCurrency(retailValue)} icon={TrendingUp} tone="success" />
              <StatCard label="Low Stock" value={low.length} icon={AlertTriangle} tone="warning" />
              <StatCard label="Expired" value={expired.length} icon={CalendarX} tone="destructive" />
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <MonthlyStockAddedChart />
              <ExpiryTrendChart />
              <LowStockTrendChart />
              <CategoryPieChart />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
}

function ReportTable({ items }: { items: ReturnType<typeof useMedicineStore.getState>["medicines"] }) {
  return (
    <div className="rounded-xl border bg-card shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Batch</TableHead>
            <TableHead>Expiry</TableHead>
            <TableHead>Stock</TableHead>
            <TableHead>Value</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center text-muted-foreground py-6">
                Nothing to report here.
              </TableCell>
            </TableRow>
          ) : (
            items.map((m) => (
              <TableRow key={m.id}>
                <TableCell className="font-medium">{m.name}</TableCell>
                <TableCell>{m.category}</TableCell>
                <TableCell>{m.batchNumber}</TableCell>
                <TableCell>{formatDate(m.expiryDate)}</TableCell>
                <TableCell>{m.quantity}</TableCell>
                <TableCell>{formatCurrency(m.quantity * m.purchasePrice)}</TableCell>
                <TableCell>
                  <StatusBadge medicine={m} />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
