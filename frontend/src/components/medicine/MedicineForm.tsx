import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { medicineSchema, type MedicineFormValues } from "@/lib/schemas";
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
import { useCategoryStore } from "@/lib/store/categories";
import { useSupplierStore } from "@/lib/store/suppliers";
import { ImageUploader } from "./ImageUploader";
import type { Medicine } from "@/lib/types";

const units = ["Tablet", "Capsule", "Bottle", "Tube", "Inhaler", "Injection", "Sachet", "Box"];

export function MedicineForm({
  defaultValues,
  onSubmit,
  submitLabel = "Save Medicine",
}: {
  defaultValues?: Partial<MedicineFormValues>;
  onSubmit: (v: MedicineFormValues) => void;
  submitLabel?: string;
}) {
  const categories = useCategoryStore((s) => s.categories);
  const suppliers = useSupplierStore((s) => s.suppliers);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<MedicineFormValues>({
    resolver: zodResolver(medicineSchema),
    defaultValues: {
      name: "",
      genericName: "",
      brandName: "",
      company: "",
      manufacturer: "",
      category: "",
      batchNumber: "",
      mfgDate: "",
      expiryDate: "",
      purchasePrice: 0,
      sellingPrice: 0,
      quantity: 0,
      minStockLevel: 0,
      unit: "",
      storageLocation: "",
      supplierId: null,
      barcode: "",
      description: "",
      image: null,
      ...defaultValues,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <Section title="Basic Information">
        <Field label="Medicine Name" error={errors.name?.message}>
          <Input placeholder="Enter medicine name" {...register("name")} />
        </Field>
        <Field label="Generic Name" error={errors.genericName?.message}>
          <Input placeholder="e.g. Paracetamol" {...register("genericName")} />
        </Field>
        <Field label="Brand Name" error={errors.brandName?.message}>
          <Input placeholder="e.g. Panadol" {...register("brandName")} />
        </Field>
        <Field label="Company" error={errors.company?.message}>
          <Input placeholder="Enter company name" {...register("company")} />
        </Field>
        <Field label="Manufacturer" error={errors.manufacturer?.message}>
          <Input placeholder="Enter manufacturer name" {...register("manufacturer")} />
        </Field>
      </Section>

      <Section title="Classification">
        <Field label="Category" error={errors.category?.message}>
          <Controller
            control={control}
            name="category"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c.id} value={c.name}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>
        <Field label="Unit" error={errors.unit?.message}>
          <Controller
            control={control}
            name="unit"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Select unit" />
                </SelectTrigger>
                <SelectContent>
                  {units.map((u) => (
                    <SelectItem key={u} value={u}>
                      {u}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>
        <Field label="Barcode" error={errors.barcode?.message}>
          <Input placeholder="Scan or enter barcode" {...register("barcode")} />
        </Field>
      </Section>

      <Section title="Batch & Dates">
        <Field label="Batch Number" error={errors.batchNumber?.message}>
          <Input placeholder="Enter batch number" {...register("batchNumber")} />
        </Field>
        <Field label="Manufacturing Date" error={errors.mfgDate?.message}>
          <Input type="date" {...register("mfgDate")} />
        </Field>
        <Field label="Expiry Date" error={errors.expiryDate?.message}>
          <Input type="date" {...register("expiryDate")} />
        </Field>
      </Section>

      <Section title="Pricing">
        <Field label="Purchase Price" error={errors.purchasePrice?.message}>
          <Input type="number" step="0.01" placeholder="0.00" {...register("purchasePrice")} />
        </Field>
        <Field label="Selling Price" error={errors.sellingPrice?.message}>
          <Input type="number" step="0.01" placeholder="0.00" {...register("sellingPrice")} />
        </Field>
      </Section>

      <Section title="Stock & Logistics">
        <Field label="Quantity in Stock" error={errors.quantity?.message}>
          <Input type="number" placeholder="0" {...register("quantity")} />
        </Field>
        <Field label="Minimum Stock Level" error={errors.minStockLevel?.message}>
          <Input type="number" placeholder="0" {...register("minStockLevel")} />
        </Field>
        <Field label="Storage Location" error={errors.storageLocation?.message}>
          <Input placeholder="e.g. Shelf A1 / Fridge" {...register("storageLocation")} />
        </Field>
        <Field label="Supplier">
          <Controller
            control={control}
            name="supplierId"
            render={({ field }) => (
              <Select
                value={field.value ?? "none"}
                onValueChange={(v) => field.onChange(v === "none" ? null : v)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select supplier" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">— None —</SelectItem>
                  {suppliers.map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.name} · {s.company}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>
      </Section>

      <Section title="Media & Description">
        <div className="md:col-span-2">
          <Label className="mb-2 block text-sm font-medium">Medicine Image</Label>
          <Controller
            control={control}
            name="image"
            render={({ field }) => (
              <ImageUploader value={field.value} onChange={field.onChange} />
            )}
          />
        </div>
        <div className="md:col-span-2">
          <Label className="mb-2 block text-sm font-medium">Description</Label>
          <Textarea
            placeholder="Enter description, dosage, usage notes…"
            rows={4}
            {...register("description")}
          />
        </div>
      </Section>

      <div className="flex justify-end gap-2">
        <Button type="submit" disabled={isSubmitting} size="lg">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <h3 className="mb-4 text-sm font-semibold text-foreground">{title}</h3>
      <div className="grid gap-4 md:grid-cols-2">{children}</div>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium">{label}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

export function medicineToFormValues(m: Medicine): MedicineFormValues {
  return {
    name: m.name,
    genericName: m.genericName,
    brandName: m.brandName,
    company: m.company,
    manufacturer: m.manufacturer,
    category: m.category,
    batchNumber: m.batchNumber,
    mfgDate: m.mfgDate.slice(0, 10),
    expiryDate: m.expiryDate.slice(0, 10),
    purchasePrice: m.purchasePrice,
    sellingPrice: m.sellingPrice,
    quantity: m.quantity,
    minStockLevel: m.minStockLevel,
    unit: m.unit,
    storageLocation: m.storageLocation,
    supplierId: m.supplierId,
    barcode: m.barcode,
    description: m.description,
    image: m.image,
  };
}
