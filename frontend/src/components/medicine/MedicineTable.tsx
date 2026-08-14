import { useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowUpDown,
  Eye,
  Pencil,
  Archive as ArchiveIcon,
  RotateCcw,
  Trash2,
  MoreHorizontal,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
import type { Medicine } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils/format";
import { MedicineImage } from "./MedicineImage";
import { StatusBadge } from "./StatusBadge";
import { ExpiryCountdown } from "./ExpiryCountdown";
import { useMedicineStore } from "@/lib/store/medicines";
import { EmptyState } from "@/components/common/EmptyState";
import { Pill } from "lucide-react";

export function MedicineTable({
  medicines,
  search,
  isArchivedView,
}: {
  medicines: Medicine[];
  search: string;
  isArchivedView?: boolean;
}) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const archive = useMedicineStore((s) => s.archive);
  const restore = useMedicineStore((s) => s.restore);
  const remove = useMedicineStore((s) => s.remove);
  const navigate = useNavigate();

  const columns = useMemo<ColumnDef<Medicine>[]>(
    () => [
      {
        id: "image",
        header: "",
        cell: ({ row }) => (
          <MedicineImage src={row.original.image} alt={row.original.name} className="h-10 w-10" />
        ),
        enableSorting: false,
      },
      {
        accessorKey: "name",
        header: ({ column }) => (
          <SortableHeader label="Medicine" onClick={() => column.toggleSorting()} />
        ),
        cell: ({ row }) => (
          <Link
            to="/medicines/$id"
            params={{ id: row.original.id }}
            className="font-medium text-foreground hover:underline"
          >
            {row.original.name}
            <div className="text-xs text-muted-foreground">{row.original.genericName}</div>
          </Link>
        ),
      },
      { accessorKey: "company", header: "Company" },
      { accessorKey: "category", header: "Category" },
      { accessorKey: "batchNumber", header: "Batch" },
      {
        accessorKey: "expiryDate",
        header: ({ column }) => (
          <SortableHeader label="Expiry" onClick={() => column.toggleSorting()} />
        ),
        cell: ({ row }) => (
          <div className="space-y-1">
            <div className="text-sm">{formatDate(row.original.expiryDate)}</div>
            <ExpiryCountdown date={row.original.expiryDate} />
          </div>
        ),
      },
      {
        accessorKey: "purchasePrice",
        header: "Purchase",
        cell: ({ row }) => formatCurrency(row.original.purchasePrice),
      },
      {
        accessorKey: "sellingPrice",
        header: "Selling",
        cell: ({ row }) => formatCurrency(row.original.sellingPrice),
      },
      {
        accessorKey: "quantity",
        header: ({ column }) => (
          <SortableHeader label="Stock" onClick={() => column.toggleSorting()} />
        ),
        cell: ({ row }) => (
          <span className="tabular-nums">
            {row.original.quantity} <span className="text-muted-foreground text-xs">{row.original.unit}</span>
          </span>
        ),
      },
      {
        id: "status",
        header: "Status",
        cell: ({ row }) => <StatusBadge medicine={row.original} />,
      },
      {
        id: "actions",
        header: "",
        cell: ({ row }) => {
          const m = row.original;
          return (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => navigate({ to: "/medicines/$id", params: { id: m.id } })}>
                  <Eye className="mr-2 h-4 w-4" /> View
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => navigate({ to: "/medicines/$id/edit", params: { id: m.id } })}
                >
                  <Pencil className="mr-2 h-4 w-4" /> Edit
                </DropdownMenuItem>
                {m.status === "active" ? (
                  <ConfirmItem
                    icon={<ArchiveIcon className="mr-2 h-4 w-4" />}
                    label="Archive"
                    description={`Archive "${m.name}"? It stays recoverable in the Archived tab.`}
                    onConfirm={() => archive(m.id)}
                  />
                ) : (
                  <>
                    <DropdownMenuItem onClick={() => restore(m.id)}>
                      <RotateCcw className="mr-2 h-4 w-4" /> Restore
                    </DropdownMenuItem>
                    <ConfirmItem
                      icon={<Trash2 className="mr-2 h-4 w-4" />}
                      label="Delete permanently"
                      destructive
                      description={`Permanently delete "${m.name}"? This cannot be undone.`}
                      onConfirm={() => remove(m.id)}
                    />
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          );
        },
      },
    ],
    [archive, restore, remove, navigate],
  );

  const table = useReactTable({
    data: medicines,
    columns,
    state: { sorting, globalFilter: search },
    onSortingChange: setSorting,
    globalFilterFn: (row, _colId, filter: string) => {
      const q = filter.trim().toLowerCase();
      if (!q) return true;
      const m = row.original;
      return [
        m.name,
        m.genericName,
        m.brandName,
        m.company,
        m.manufacturer,
        m.category,
        m.batchNumber,
        m.barcode,
      ]
        .filter(Boolean)
        .some((s) => s.toLowerCase().includes(q));
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 10 } },
  });

  if (medicines.length === 0) {
    return (
      <EmptyState
        icon={Pill}
        title={isArchivedView ? "No archived medicines" : "No medicines found"}
        description={
          isArchivedView
            ? "Archived medicines will appear here."
            : "Start building your inventory by adding your first medicine."
        }
      />
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border bg-card shadow-sm">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id}>
                {hg.headers.map((h) => (
                  <TableHead key={h.id}>
                    {h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                  No medicines match your search.
                </TableCell>
              </TableRow>
            ) : (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <div>
          Page {table.getState().pagination.pageIndex + 1} of{" "}
          {Math.max(1, table.getPageCount())} · {table.getFilteredRowModel().rows.length} results
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}

function SortableHeader({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground hover:text-foreground"
    >
      {label}
      <ArrowUpDown className="h-3 w-3" />
    </button>
  );
}

function ConfirmItem({
  icon,
  label,
  description,
  onConfirm,
  destructive,
}: {
  icon: React.ReactNode;
  label: string;
  description: string;
  onConfirm: () => void;
  destructive?: boolean;
}) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <DropdownMenuItem
          onSelect={(e) => e.preventDefault()}
          className={destructive ? "text-destructive" : ""}
        >
          {icon} {label}
        </DropdownMenuItem>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            className={destructive ? "bg-destructive text-destructive-foreground hover:bg-destructive/90" : ""}
            onClick={onConfirm}
          >
            Confirm
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
