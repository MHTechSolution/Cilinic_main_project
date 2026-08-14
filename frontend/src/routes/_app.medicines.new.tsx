import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/layouts/AppShell";
import { MedicineForm } from "@/components/medicine/MedicineForm";
import { useMedicineStore } from "@/lib/store/medicines";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_app/medicines/new")({
  head: () => ({ meta: [{ title: "Add Medicine — MediCare" }] }),
  component: NewMedicinePage,
});

function NewMedicinePage() {
  const add = useMedicineStore((s) => s.add);
  const navigate = useNavigate();

  return (
    <AppShell title="Add Medicine">
      <div className="mx-auto max-w-5xl space-y-4">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => navigate({ to: "/medicines" })}>
            <ArrowLeft className="mr-1 h-4 w-4" /> Back
          </Button>
        </div>
        <div>
          <h2 className="text-2xl font-bold">New Medicine</h2>
          <p className="text-sm text-muted-foreground">
            Fill in every field to add a medicine to your clinic's inventory.
          </p>
        </div>
        <MedicineForm
          submitLabel="Add Medicine"
          onSubmit={async (v) => {
            try {
              const created = await add({
                ...v,
                mfgDate: new Date(v.mfgDate).toISOString(),
                expiryDate: new Date(v.expiryDate).toISOString(),
              });
              toast.success(`${created.name} added`);
              navigate({ to: "/medicines" });
            } catch {
              // store already showed an error toast
            }
          }}
        />
      </div>
    </AppShell>
  );
}
