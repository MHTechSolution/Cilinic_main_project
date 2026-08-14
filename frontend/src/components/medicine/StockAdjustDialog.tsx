import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { stockAdjustSchema, type StockAdjustValues } from "@/lib/schemas";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useMedicineStore } from "@/lib/store/medicines";
import { PackagePlus } from "lucide-react";

const reasons = ["Purchased", "Sold", "Expired", "Damaged", "Correction", "Other"] as const;

export function StockAdjustDialog({
  medicineId,
  trigger,
}: {
  medicineId: string;
  trigger?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const adjust = useMedicineStore((s) => s.adjustStock);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<StockAdjustValues>({
    resolver: zodResolver(stockAdjustSchema),
    defaultValues: { delta: 0, reason: "Purchased", note: "" },
  });
  const reason = watch("reason");

  function onSubmit(v: StockAdjustValues) {
    adjust(medicineId, v.delta, v.reason, v.note);
    reset();
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button variant="outline" size="sm">
            <PackagePlus className="mr-2 h-4 w-4" /> Adjust Stock
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Adjust Stock</DialogTitle>
          <DialogDescription>
            Enter a positive delta to add stock or a negative delta to remove.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label className="mb-1.5 block text-sm">Quantity change</Label>
            <Input type="number" placeholder="e.g. 50 or -10" {...register("delta")} />
            {errors.delta && (
              <p className="mt-1 text-xs text-destructive">{errors.delta.message}</p>
            )}
          </div>
          <div>
            <Label className="mb-1.5 block text-sm">Reason</Label>
            <Select value={reason} onValueChange={(v) => setValue("reason", v as StockAdjustValues["reason"])}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {reasons.map((r) => (
                  <SelectItem key={r} value={r}>
                    {r}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="mb-1.5 block text-sm">Note (optional)</Label>
            <Textarea rows={3} placeholder="Add a note…" {...register("note")} />
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
