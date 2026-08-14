import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/layouts/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, RefreshCcw, Search } from "lucide-react";
import { MedicineTable } from "@/components/medicine/MedicineTable";
import { useMedicineStore } from "@/lib/store/medicines";
import { getExpiryStatus, getStockStatus } from "@/lib/utils/expiry";
import { ExportMenu, ImportMenu } from "@/components/common/ExportMenu";
import { toast } from "sonner";

type Filter =
  | "all"
  | "in-stock"
  | "out-of-stock"
  | "low-stock"
  | "expired"
  | "expiring-soon"
  | "newest"
  | "oldest";

export const Route = createFileRoute("/_app/medicines/")({
  head: () => ({ meta: [{ title: "Medicines — MediCare" }] }),
  component: MedicinesPage,
});

function MedicinesPage() {
  const medicines = useMedicineStore((s) => s.medicines);
  const [tab, setTab] = useState<"active" | "archived">("active");
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let list = medicines.filter((m) => (tab === "active" ? m.status === "active" : m.status === "archived"));
    switch (filter) {
      case "in-stock":
        list = list.filter((m) => getStockStatus(m) === "ok");
        break;
      case "out-of-stock":
        list = list.filter((m) => getStockStatus(m) === "out");
        break;
      case "low-stock":
        list = list.filter((m) => getStockStatus(m) === "low");
        break;
      case "expired":
        list = list.filter((m) => getExpiryStatus(m.expiryDate) === "expired");
        break;
      case "expiring-soon":
        list = list.filter((m) => getExpiryStatus(m.expiryDate) === "expiring-soon");
        break;
      case "newest":
        list = [...list].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
        break;
      case "oldest":
        list = [...list].sort((a, b) => +new Date(a.createdAt) - +new Date(b.createdAt));
        break;
    }
    return list;
  }, [medicines, tab, filter]);

  return (
    <AppShell title="Medicines">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold">Medicine Inventory</h2>
            <p className="text-sm text-muted-foreground">
              Search, filter, and manage every medicine in your clinic.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={() => toast.success("Inventory refreshed")}>
              <RefreshCcw className="mr-2 h-4 w-4" /> Refresh
            </Button>
            <ImportMenu />
            <ExportMenu />
            <Button asChild size="sm">
              <Link to="/medicines/new">
                <Plus className="mr-2 h-4 w-4" /> Add Medicine
              </Link>
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)}>
            <TabsList>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="archived">Archived</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, batch, supplier, company, manufacturer, barcode, category…"
              className="pl-9"
            />
          </div>
          <Select value={filter} onValueChange={(v) => setFilter(v as Filter)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Medicines</SelectItem>
              <SelectItem value="in-stock">In Stock</SelectItem>
              <SelectItem value="out-of-stock">Out of Stock</SelectItem>
              <SelectItem value="low-stock">Low Stock</SelectItem>
              <SelectItem value="expired">Expired</SelectItem>
              <SelectItem value="expiring-soon">Expiring Soon</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="oldest">Oldest</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <MedicineTable medicines={filtered} search={search} isArchivedView={tab === "archived"} />
      </div>
    </AppShell>
  );
}
