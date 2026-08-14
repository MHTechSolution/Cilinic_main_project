import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/layouts/AppShell";
import { Button } from "@/components/ui/button";
import { MedicineImage } from "@/components/medicine/MedicineImage";
import { StatusBadge } from "@/components/medicine/StatusBadge";
import { ExpiryCountdown } from "@/components/medicine/ExpiryCountdown";
import { StockAdjustDialog } from "@/components/medicine/StockAdjustDialog";
import { useMedicineStore } from "@/lib/store/medicines";
import { useSupplierStore } from "@/lib/store/suppliers";
import { useAuditStore } from "@/lib/store/audit";
import { formatCurrency, formatDate, formatDateTime } from "@/lib/utils/format";
import { ArrowLeft, Pencil, Archive as ArchiveIcon, RotateCcw } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export const Route = createFileRoute("/_app/medicines/$id/")({
  head: () => ({ meta: [{ title: "Medicine Details — MediCare" }] }),
  component: MedicineDetailsPage,
});

function MedicineDetailsPage() {
  const { id } = Route.useParams();
  const medicines = useMedicineStore((s) => s.medicines);
  const suppliers = useSupplierStore((s) => s.suppliers);
  const entries = useAuditStore((s) => s.entries);
  const medicine = medicines.find((m) => m.id === id);
  const supplier = medicine?.supplierId ? suppliers.find((x) => x.id === medicine.supplierId) : undefined;
  const audit = entries.filter((e) => e.entityId === id);
  const archive = useMedicineStore((s) => s.archive);
  const restore = useMedicineStore((s) => s.restore);
  const navigate = useNavigate();

  if (!medicine) {
    return (
      <AppShell title="Medicine Details">
        <div className="rounded-xl border bg-card p-8 text-center">
          <h2 className="text-lg font-semibold">Medicine not found</h2>
          <p className="text-sm text-muted-foreground">It may have been deleted.</p>
          <Button asChild className="mt-4">
            <Link to="/medicines">Back to Medicines</Link>
          </Button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Medicine Details">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={() => navigate({ to: "/medicines" })}>
            <ArrowLeft className="mr-1 h-4 w-4" /> Back
          </Button>
          <div className="flex gap-2">
            <StockAdjustDialog medicineId={medicine.id} />
            <Button variant="outline" size="sm" asChild>
              <Link to="/medicines/$id/edit" params={{ id: medicine.id }}>
                <Pencil className="mr-2 h-4 w-4" /> Edit
              </Link>
            </Button>
            {medicine.status === "active" ? (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <ArchiveIcon className="mr-2 h-4 w-4" /> Archive
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Archive {medicine.name}?</AlertDialogTitle>
                    <AlertDialogDescription>
                      The medicine will move to the Archived tab and can be restored anytime.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => archive(medicine.id)}>
                      Archive
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={() => restore(medicine.id)}
              >
                <RotateCcw className="mr-2 h-4 w-4" /> Restore
              </Button>
            )}
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <div className="flex flex-col gap-6 md:flex-row">
            <MedicineImage src={medicine.image} alt={medicine.name} className="h-40 w-40 shrink-0" />
            <div className="flex-1 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold">{medicine.name}</h1>
                <StatusBadge medicine={medicine} />
              </div>
              <p className="text-sm text-muted-foreground">
                {medicine.genericName} · {medicine.brandName}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <ExpiryCountdown date={medicine.expiryDate} />
                <span className="rounded-full bg-muted px-2 py-0.5 text-xs">Batch {medicine.batchNumber}</span>
                <span className="rounded-full bg-muted px-2 py-0.5 text-xs">{medicine.category}</span>
              </div>
              <div className="grid gap-2 pt-2 text-sm sm:grid-cols-3">
                <Stat label="In Stock" value={`${medicine.quantity} ${medicine.unit}`} />
                <Stat label="Min Level" value={`${medicine.minStockLevel} ${medicine.unit}`} />
                <Stat label="Selling" value={formatCurrency(medicine.sellingPrice)} />
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <Card title="Information">
            <Row k="Company" v={medicine.company} />
            <Row k="Manufacturer" v={medicine.manufacturer} />
            <Row k="Category" v={medicine.category} />
            <Row k="Unit" v={medicine.unit} />
            <Row k="Barcode" v={medicine.barcode || "—"} />
            <Row k="Storage" v={medicine.storageLocation} />
            <Row k="Purchase Price" v={formatCurrency(medicine.purchasePrice)} />
            <Row k="Selling Price" v={formatCurrency(medicine.sellingPrice)} />
            <Row k="Created" v={formatDate(medicine.createdAt)} />
            <Row k="Updated" v={formatDate(medicine.updatedAt)} />
          </Card>

          <Card title="Expiry">
            <Row k="Manufacturing" v={formatDate(medicine.mfgDate)} />
            <Row k="Expiry" v={formatDate(medicine.expiryDate)} />
            <div className="mt-3">
              <ExpiryCountdown date={medicine.expiryDate} />
            </div>
          </Card>

          <Card title="Supplier">
            {supplier ? (
              <>
                <Row k="Name" v={supplier.name} />
                <Row k="Company" v={supplier.company} />
                <Row k="Phone" v={supplier.phone} />
                <Row k="Email" v={supplier.email} />
                <Row k="Address" v={supplier.address} />
              </>
            ) : (
              <p className="text-sm text-muted-foreground">No supplier linked.</p>
            )}
          </Card>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card title="Stock History">
            {medicine.stockHistory.length === 0 ? (
              <p className="text-sm text-muted-foreground">No stock changes yet.</p>
            ) : (
              <ul className="space-y-2">
                {medicine.stockHistory.map((h) => (
                  <li
                    key={h.id}
                    className="flex items-center justify-between rounded-lg border bg-muted/30 px-3 py-2"
                  >
                    <div>
                      <div className="text-sm font-medium">
                        <span className={h.delta >= 0 ? "text-success-foreground" : "text-destructive"}>
                          {h.delta > 0 ? `+${h.delta}` : h.delta}
                        </span>{" "}
                        <span className="text-muted-foreground">· {h.reason}</span>
                      </div>
                      {h.note && <div className="text-xs text-muted-foreground">{h.note}</div>}
                    </div>
                    <span className="text-xs text-muted-foreground">{formatDate(h.date)}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card title="Timeline">
            {audit.length === 0 ? (
              <p className="text-sm text-muted-foreground">No timeline events yet.</p>
            ) : (
              <ol className="relative space-y-3 border-l pl-4">
                {audit.map((a) => (
                  <li key={a.id} className="relative">
                    <span className="absolute -left-[22px] top-1 h-3 w-3 rounded-full bg-primary" />
                    <div className="text-sm">
                      <span className="font-medium">{a.actor}</span>{" "}
                      <span className="text-muted-foreground">{a.action.replace("_", " ")}</span>{" "}
                      <span className="font-medium">{a.entityName}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">{formatDateTime(a.timestamp)}</div>
                  </li>
                ))}
              </ol>
            )}
          </Card>
        </div>

        {medicine.description && (
          <Card title="Description">
            <p className="text-sm text-muted-foreground">{medicine.description}</p>
          </Card>
        )}
      </div>
    </AppShell>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <h3 className="mb-3 text-sm font-semibold">{title}</h3>
      {children}
    </div>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b py-1.5 text-sm last:border-0">
      <span className="text-muted-foreground">{k}</span>
      <span className="font-medium text-right">{v}</span>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-muted/40 px-3 py-2">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="text-sm font-semibold">{value}</div>
    </div>
  );
}
