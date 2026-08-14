import { i as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { t as useSupplierStore } from "./_ssr/suppliers-3lBzYLKj.mjs";
import { I as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as Input, t as Button } from "./_ssr/input-BTXCllkk.mjs";
import { _ as Pencil, h as Plus, o as Trash2, r as Truck } from "./_libs/lucide-react.mjs";
import { t as AppShell } from "./_ssr/AppShell-_H6POerB.mjs";
import { t as Label } from "./_ssr/label-CMVihPD1.mjs";
import { t as Textarea } from "./_ssr/textarea-BrDVxFRM.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, s as DialogTrigger, t as Dialog } from "./_ssr/dialog-CNq5nOTt.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, l as AlertDialogTrigger, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./_ssr/alert-dialog-7hOBG85F.mjs";
import { t as EmptyState } from "./_ssr/EmptyState-DVLlx8oI.mjs";
import { a as supplierSchema } from "./_ssr/schemas-DkvNV5FR.mjs";
import { r as useForm, t as u } from "./_libs/@hookform/resolvers+[...].mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./_ssr/table-CEHjqnFq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.suppliers-oLOCnHzb.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SuppliersPage() {
	const suppliers = useSupplierStore((s) => s.suppliers);
	const add = useSupplierStore((s) => s.add);
	const update = useSupplierStore((s) => s.update);
	const remove = useSupplierStore((s) => s.remove);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const { register, handleSubmit, reset, formState: { errors } } = useForm({
		resolver: u(supplierSchema),
		defaultValues: {
			name: "",
			company: "",
			phone: "",
			email: "",
			address: "",
			notes: ""
		}
	});
	function openNew() {
		setEditing(null);
		reset({
			name: "",
			company: "",
			phone: "",
			email: "",
			address: "",
			notes: ""
		});
		setOpen(true);
	}
	function openEdit(s) {
		setEditing(s);
		reset({
			name: s.name,
			company: s.company,
			phone: s.phone,
			email: s.email,
			address: s.address,
			notes: s.notes
		});
		setOpen(true);
	}
	function onSubmit(v) {
		if (editing) update(editing.id, v);
		else add(v);
		setOpen(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Suppliers",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-bold",
					children: "Suppliers"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Contact info for the vendors you buy from."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
					open,
					onOpenChange: setOpen,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: openNew,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 h-4 w-4" }), " New Supplier"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						className: "max-w-lg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: editing ? "Edit Supplier" : "New Supplier" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSubmit(onSubmit),
							className: "grid gap-3 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldB, {
									label: "Supplier Name",
									error: errors.name?.message,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										placeholder: "Enter contact name",
										...register("name")
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldB, {
									label: "Company",
									error: errors.company?.message,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										placeholder: "Enter company",
										...register("company")
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldB, {
									label: "Phone",
									error: errors.phone?.message,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										placeholder: "+92 300 0000000",
										...register("phone")
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldB, {
									label: "Email",
									error: errors.email?.message,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										placeholder: "name@company.com",
										...register("email")
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldB, {
									label: "Address",
									full: true,
									error: errors.address?.message,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										placeholder: "Street, City",
										...register("address")
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldB, {
									label: "Notes",
									full: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										rows: 3,
										placeholder: "Optional notes",
										...register("notes")
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
									className: "sm:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										variant: "ghost",
										onClick: () => setOpen(false),
										children: "Cancel"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "submit",
										children: "Save"
									})]
								})
							]
						})]
					})]
				})]
			}), suppliers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: Truck,
				title: "No suppliers yet",
				actionLabel: "Add your first supplier",
				onAction: openNew
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border bg-card shadow-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Name" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Company" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Phone" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Email" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Address" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { className: "w-[100px]" })
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: suppliers.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "font-medium",
						children: s.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: s.company }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: s.phone }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: s.email }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "max-w-[280px] truncate",
						children: s.address
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-end gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							className: "h-8 w-8",
							onClick: () => openEdit(s),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "icon",
								className: "h-8 w-8 text-destructive",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
							"Delete \"",
							s.name,
							"\"?"
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "Existing medicines will keep their supplier reference until you update them." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
							className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
							onClick: () => remove(s.id),
							children: "Delete"
						})] })] })] })]
					}) })
				] }, s.id)) })] })
			})]
		})
	});
}
function FieldB({ label, error, full, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: full ? "sm:col-span-2" : "",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				className: "mb-1.5 block text-sm",
				children: label
			}),
			children,
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-destructive",
				children: error
			})
		]
	});
}
//#endregion
export { SuppliersPage as component };
