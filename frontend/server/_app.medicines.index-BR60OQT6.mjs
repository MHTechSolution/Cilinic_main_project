import { i as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { n as useMedicineStore } from "./_ssr/medicines-CiQi8zLD.mjs";
import { g as Link, v as useNavigate } from "./_libs/@tanstack/react-router+[...].mjs";
import { I as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as Input, t as Button } from "./_ssr/input-BTXCllkk.mjs";
import { A as Ellipsis, B as ArrowUpDown, H as Archive, _ as Pencil, d as Search, f as RotateCcw, g as Pill, h as Plus, k as Eye, o as Trash2, p as RefreshCcw } from "./_libs/lucide-react.mjs";
import { a as DropdownMenuTrigger, c as formatDate, d as getStockStatus, i as DropdownMenuItem, n as DropdownMenu, r as DropdownMenuContent, s as formatCurrency, t as AppShell, u as getExpiryStatus } from "./_ssr/AppShell-_H6POerB.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, l as AlertDialogTrigger, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./_ssr/alert-dialog-7hOBG85F.mjs";
import { t as EmptyState } from "./_ssr/EmptyState-DVLlx8oI.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./_ssr/select-C61vc9uD.mjs";
import { n as MedicineImage, t as ExpiryCountdown } from "./_ssr/ExpiryCountdown-CYw8V7mw.mjs";
import { t as StatusBadge } from "./_ssr/StatusBadge-CikdjnVU.mjs";
import { a as TabsList, n as ImportMenu, o as TabsTrigger, r as Tabs, t as ExportMenu } from "./_ssr/ExportMenu-CICWrk8H.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./_ssr/table-CEHjqnFq.mjs";
import { a as getPaginationRowModel, i as getFilteredRowModel, n as useReactTable, o as getSortedRowModel, r as getCoreRowModel, t as flexRender } from "./_libs/@tanstack/react-table+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.medicines.index-BR60OQT6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MedicineTable({ medicines, search, isArchivedView }) {
	const [sorting, setSorting] = (0, import_react.useState)([]);
	const archive = useMedicineStore((s) => s.archive);
	const restore = useMedicineStore((s) => s.restore);
	const remove = useMedicineStore((s) => s.remove);
	const navigate = useNavigate();
	const columns = (0, import_react.useMemo)(() => [
		{
			id: "image",
			header: "",
			cell: ({ row }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MedicineImage, {
				src: row.original.image,
				alt: row.original.name,
				className: "h-10 w-10"
			}),
			enableSorting: false
		},
		{
			accessorKey: "name",
			header: ({ column }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortableHeader, {
				label: "Medicine",
				onClick: () => column.toggleSorting()
			}),
			cell: ({ row }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/medicines/$id",
				params: { id: row.original.id },
				className: "font-medium text-foreground hover:underline",
				children: [row.original.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs text-muted-foreground",
					children: row.original.genericName
				})]
			})
		},
		{
			accessorKey: "company",
			header: "Company"
		},
		{
			accessorKey: "category",
			header: "Category"
		},
		{
			accessorKey: "batchNumber",
			header: "Batch"
		},
		{
			accessorKey: "expiryDate",
			header: ({ column }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortableHeader, {
				label: "Expiry",
				onClick: () => column.toggleSorting()
			}),
			cell: ({ row }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-sm",
					children: formatDate(row.original.expiryDate)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpiryCountdown, { date: row.original.expiryDate })]
			})
		},
		{
			accessorKey: "purchasePrice",
			header: "Purchase",
			cell: ({ row }) => formatCurrency(row.original.purchasePrice)
		},
		{
			accessorKey: "sellingPrice",
			header: "Selling",
			cell: ({ row }) => formatCurrency(row.original.sellingPrice)
		},
		{
			accessorKey: "quantity",
			header: ({ column }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortableHeader, {
				label: "Stock",
				onClick: () => column.toggleSorting()
			}),
			cell: ({ row }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "tabular-nums",
				children: [
					row.original.quantity,
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground text-xs",
						children: row.original.unit
					})
				]
			})
		},
		{
			id: "status",
			header: "Status",
			cell: ({ row }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { medicine: row.original })
		},
		{
			id: "actions",
			header: "",
			cell: ({ row }) => {
				const m = row.original;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						className: "h-8 w-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { className: "h-4 w-4" })
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
					align: "end",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
							onClick: () => navigate({
								to: "/medicines/$id",
								params: { id: m.id }
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "mr-2 h-4 w-4" }), " View"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
							onClick: () => navigate({
								to: "/medicines/$id/edit",
								params: { id: m.id }
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "mr-2 h-4 w-4" }), " Edit"]
						}),
						m.status === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmItem, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Archive, { className: "mr-2 h-4 w-4" }),
							label: "Archive",
							description: `Archive "${m.name}"? It stays recoverable in the Archived tab.`,
							onConfirm: () => archive(m.id)
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
							onClick: () => restore(m.id),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "mr-2 h-4 w-4" }), " Restore"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmItem, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "mr-2 h-4 w-4" }),
							label: "Delete permanently",
							destructive: true,
							description: `Permanently delete "${m.name}"? This cannot be undone.`,
							onConfirm: () => remove(m.id)
						})] })
					]
				})] });
			}
		}
	], [
		archive,
		restore,
		remove,
		navigate
	]);
	const table = useReactTable({
		data: medicines,
		columns,
		state: {
			sorting,
			globalFilter: search
		},
		onSortingChange: setSorting,
		globalFilterFn: (row, _colId, filter) => {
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
				m.barcode
			].filter(Boolean).some((s) => s.toLowerCase().includes(q));
		},
		getCoreRowModel: getCoreRowModel(),
		getSortedRowModel: getSortedRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
		initialState: { pagination: { pageSize: 10 } }
	});
	if (medicines.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		icon: Pill,
		title: isArchivedView ? "No archived medicines" : "No medicines found",
		description: isArchivedView ? "Archived medicines will appear here." : "Start building your inventory by adding your first medicine."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-xl border bg-card shadow-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: table.getHeaderGroups().map((hg) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: hg.headers.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext()) }, h.id)) }, hg.id)) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: table.getRowModel().rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				colSpan: columns.length,
				className: "h-24 text-center text-muted-foreground",
				children: "No medicines match your search."
			}) }) : table.getRowModel().rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: row.getVisibleCells().map((cell) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: flexRender(cell.column.columnDef.cell, cell.getContext()) }, cell.id)) }, row.id)) })] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				"Page ",
				table.getState().pagination.pageIndex + 1,
				" of",
				" ",
				Math.max(1, table.getPageCount()),
				" · ",
				table.getFilteredRowModel().rows.length,
				" results"
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "sm",
					onClick: () => table.previousPage(),
					disabled: !table.getCanPreviousPage(),
					children: "Previous"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "sm",
					onClick: () => table.nextPage(),
					disabled: !table.getCanNextPage(),
					children: "Next"
				})]
			})]
		})]
	});
}
function SortableHeader({ label, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		onClick,
		className: "inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground hover:text-foreground",
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpDown, { className: "h-3 w-3" })]
	});
}
function ConfirmItem({ icon, label, description, onConfirm, destructive }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
			onSelect: (e) => e.preventDefault(),
			className: destructive ? "text-destructive" : "",
			children: [
				icon,
				" ",
				label
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Are you sure?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: description })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
		className: destructive ? "bg-destructive text-destructive-foreground hover:bg-destructive/90" : "",
		onClick: onConfirm,
		children: "Confirm"
	})] })] })] });
}
function MedicinesPage() {
	const medicines = useMedicineStore((s) => s.medicines);
	const [tab, setTab] = (0, import_react.useState)("active");
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [search, setSearch] = (0, import_react.useState)("");
	const filtered = (0, import_react.useMemo)(() => {
		let list = medicines.filter((m) => tab === "active" ? m.status === "active" : m.status === "archived");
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
	}, [
		medicines,
		tab,
		filter
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Medicines",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl font-bold",
						children: "Medicine Inventory"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Search, filter, and manage every medicine in your clinic."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								onClick: () => toast.success("Inventory refreshed"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCcw, { className: "mr-2 h-4 w-4" }), " Refresh"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportMenu, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExportMenu, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/medicines/new",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 h-4 w-4" }), " Add Medicine"]
								})
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
							value: tab,
							onValueChange: (v) => setTab(v),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
								value: "active",
								children: "Active"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
								value: "archived",
								children: "Archived"
							})] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex-1 min-w-[240px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: search,
								onChange: (e) => setSearch(e.target.value),
								placeholder: "Search by name, batch, supplier, company, manufacturer, barcode, category…",
								className: "pl-9"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: filter,
							onValueChange: (v) => setFilter(v),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "w-[180px]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "all",
									children: "All Medicines"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "in-stock",
									children: "In Stock"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "out-of-stock",
									children: "Out of Stock"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "low-stock",
									children: "Low Stock"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "expired",
									children: "Expired"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "expiring-soon",
									children: "Expiring Soon"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "newest",
									children: "Newest"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "oldest",
									children: "Oldest"
								})
							] })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MedicineTable, {
					medicines: filtered,
					search,
					isArchivedView: tab === "archived"
				})
			]
		})
	});
}
//#endregion
export { MedicinesPage as component };
