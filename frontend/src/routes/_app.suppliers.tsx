import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AppShell } from "@/components/layouts/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
import { useSupplierStore } from "@/lib/store/suppliers";
import { Plus, Pencil, Trash2, Truck } from "lucide-react";
import { supplierSchema, type SupplierFormValues } from "@/lib/schemas";
import { EmptyState } from "@/components/common/EmptyState";
import type { Supplier } from "@/lib/types";

export const Route = createFileRoute("/_app/suppliers")({
  head: () => ({ meta: [{ title: "Suppliers — MediCare" }] }),
  component: SuppliersPage,
});

function SuppliersPage() {
  const suppliers = useSupplierStore((s) => s.suppliers);
  const add = useSupplierStore((s) => s.add);
  const update = useSupplierStore((s) => s.update);
  const remove = useSupplierStore((s) => s.remove);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Supplier | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SupplierFormValues>({
    resolver: zodResolver(supplierSchema),
    defaultValues: { name: "", company: "", phone: "", email: "", address: "", notes: "" },
  });

  function openNew() {
    setEditing(null);
    reset({ name: "", company: "", phone: "", email: "", address: "", notes: "" });
    setOpen(true);
  }
  function openEdit(s: Supplier) {
    setEditing(s);
    reset({
      name: s.name,
      company: s.company,
      phone: s.phone,
      email: s.email,
      address: s.address,
      notes: s.notes,
    });
    setOpen(true);
  }
  function onSubmit(v: SupplierFormValues) {
    if (editing) {
      update(editing.id, v);
    } else {
      add(v);
    }
    setOpen(false);
  }

  return (
    <AppShell title="Suppliers">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold">Suppliers</h2>
            <p className="text-sm text-muted-foreground">Contact info for the vendors you buy from.</p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button onClick={openNew}>
                <Plus className="mr-2 h-4 w-4" /> New Supplier
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>{editing ? "Edit Supplier" : "New Supplier"}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit(onSubmit)} className="grid gap-3 sm:grid-cols-2">
                <FieldB label="Supplier Name" error={errors.name?.message}>
                  <Input placeholder="Enter contact name" {...register("name")} />
                </FieldB>
                <FieldB label="Company" error={errors.company?.message}>
                  <Input placeholder="Enter company" {...register("company")} />
                </FieldB>
                <FieldB label="Phone" error={errors.phone?.message}>
                  <Input placeholder="+92 300 0000000" {...register("phone")} />
                </FieldB>
                <FieldB label="Email" error={errors.email?.message}>
                  <Input placeholder="name@company.com" {...register("email")} />
                </FieldB>
                <FieldB label="Address" full error={errors.address?.message}>
                  <Input placeholder="Street, City" {...register("address")} />
                </FieldB>
                <FieldB label="Notes" full>
                  <Textarea rows={3} placeholder="Optional notes" {...register("notes")} />
                </FieldB>
                <DialogFooter className="sm:col-span-2">
                  <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Save</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {suppliers.length === 0 ? (
          <EmptyState icon={Truck} title="No suppliers yet" actionLabel="Add your first supplier" onAction={openNew} />
        ) : (
          <div className="rounded-xl border bg-card shadow-sm">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead className="w-[100px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {suppliers.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-medium">{s.name}</TableCell>
                    <TableCell>{s.company}</TableCell>
                    <TableCell>{s.phone}</TableCell>
                    <TableCell>{s.email}</TableCell>
                    <TableCell className="max-w-[280px] truncate">{s.address}</TableCell>
                    <TableCell>
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(s)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete "{s.name}"?</AlertDialogTitle>
                              <AlertDialogDescription>
                                Existing medicines will keep their supplier reference until you update them.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                onClick={() => remove(s.id)}
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </AppShell>
  );
}

function FieldB({
  label,
  error,
  full,
  children,
}: {
  label: string;
  error?: string;
  full?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <Label className="mb-1.5 block text-sm">{label}</Label>
      {children}
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
