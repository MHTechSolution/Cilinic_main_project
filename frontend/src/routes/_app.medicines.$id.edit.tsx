import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/layouts/AppShell";
import { MedicineForm, medicineToFormValues } from "@/components/medicine/MedicineForm";
import { useMedicineStore } from "@/lib/store/medicines";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/_app/medicines/$id/edit")({
  head: () => ({ meta: [{ title: "Edit Medicine — MediCare" }] }),
  component: EditMedicinePage,
});

function EditMedicinePage() {
  const { id } = Route.useParams();
  const medicine = useMedicineStore((s) => s.medicines.find((m) => m.id === id));
  const update = useMedicineStore((s) => s.update);
  const navigate = useNavigate();

  if (!medicine)
    return (
      <AppShell title="Edit Medicine">
        <p className="text-muted-foreground">Medicine not found.</p>
      </AppShell>
    );

  return (
    <AppShell title="Edit Medicine">
      <div className="mx-auto max-w-5xl space-y-4">
        <Button variant="ghost" size="sm" onClick={() => navigate({ to: "/medicines/$id", params: { id } })}>
          <ArrowLeft className="mr-1 h-4 w-4" /> Back
        </Button>
        <div>
          <h2 className="text-2xl font-bold">Edit {medicine.name}</h2>
          <p className="text-sm text-muted-foreground">Update the medicine details below.</p>
        </div>
        <MedicineForm
          defaultValues={medicineToFormValues(medicine)}
          submitLabel="Save Changes"
          onSubmit={async (v) => {
            await update(id, {
              ...v,
              mfgDate: new Date(v.mfgDate).toISOString(),
              expiryDate: new Date(v.expiryDate).toISOString(),
            });
            // store already shows a success/error toast
            navigate({ to: "/medicines/$id", params: { id } });
          }}
        />
      </div>
    </AppShell>
  );
}
