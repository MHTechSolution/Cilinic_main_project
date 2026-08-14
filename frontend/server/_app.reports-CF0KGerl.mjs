import { n as useMedicineStore } from "./_ssr/medicines-CiQi8zLD.mjs";
import { t as useSupplierStore } from "./_ssr/suppliers-3lBzYLKj.mjs";
import { I as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { R as CalendarX, a as TrendingUp, i as TriangleAlert, r as Truck, y as Package } from "./_libs/lucide-react.mjs";
import { c as formatDate, d as getStockStatus, s as formatCurrency, t as AppShell, u as getExpiryStatus } from "./_ssr/AppShell-_H6POerB.mjs";
import { a as StatCard, i as MonthlyStockAddedChart, n as ExpiryTrendChart, r as LowStockTrendChart, t as CategoryPieChart } from "./_ssr/Charts-Ci3yIbwP.mjs";
import { t as StatusBadge } from "./_ssr/StatusBadge-CikdjnVU.mjs";
import { a as TabsList, i as TabsContent, o as TabsTrigger, r as Tabs, t as ExportMenu } from "./_ssr/ExportMenu-CICWrk8H.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./_ssr/table-CEHjqnFq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.reports-CF0KGerl.js
var import_jsx_runtime = require_jsx_runtime();
function ReportsPage() {
	const medicines = useMedicineStore((s) => s.medicines).filter((m) => m.status === "active");
	const suppliers = useSupplierStore((s) => s.suppliers);
	const low = medicines.filter((m) => getStockStatus(m) === "low" || getStockStatus(m) === "out");
	const expired = medicines.filter((m) => getExpiryStatus(m.expiryDate) === "expired");
	const inventoryValue = medicines.reduce((sum, m) => sum + m.quantity * m.purchasePrice, 0);
	const retailValue = medicines.reduce((sum, m) => sum + m.quantity * m.sellingPrice, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Reports",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-bold",
					children: "Reports"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Inventory insights and exports."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExportMenu, {})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
				defaultValue: "inventory",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "inventory",
							children: "Inventory"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "low",
							children: "Low Stock"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "expired",
							children: "Expired"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "supplier",
							children: "Supplier"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "summary",
							children: "Summary"
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
						value: "inventory",
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
									label: "Total Items",
									value: medicines.length,
									icon: Package,
									tone: "primary"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
									label: "Low / Out",
									value: low.length,
									icon: TriangleAlert,
									tone: "warning"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
									label: "Expired",
									value: expired.length,
									icon: CalendarX,
									tone: "destructive"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
									label: "Inventory Value",
									value: formatCurrency(inventoryValue),
									icon: TrendingUp,
									tone: "success"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportTable, { items: medicines })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "low",
						className: "space-y-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportTable, { items: low })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "expired",
						className: "space-y-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportTable, { items: expired })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
						value: "supplier",
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-4 sm:grid-cols-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
								label: "Suppliers",
								value: suppliers.length,
								icon: Truck,
								tone: "primary"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl border bg-card shadow-sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Supplier" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Company" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Medicines Supplied" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Contact" })
							] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: suppliers.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									className: "font-medium",
									children: s.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: s.company }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: medicines.filter((m) => m.supplierId === s.id).length }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: s.phone })
							] }, s.id)) })] })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
						value: "summary",
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
									label: "Inventory Value",
									value: formatCurrency(inventoryValue),
									icon: TrendingUp,
									tone: "primary"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
									label: "Retail Value",
									value: formatCurrency(retailValue),
									icon: TrendingUp,
									tone: "success"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
									label: "Low Stock",
									value: low.length,
									icon: TriangleAlert,
									tone: "warning"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
									label: "Expired",
									value: expired.length,
									icon: CalendarX,
									tone: "destructive"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 lg:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthlyStockAddedChart, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpiryTrendChart, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LowStockTrendChart, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryPieChart, {})
							]
						})]
					})
				]
			})]
		})
	});
}
function ReportTable({ items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "rounded-xl border bg-card shadow-sm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Name" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Category" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Batch" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Expiry" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Stock" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Value" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" })
		] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
			colSpan: 7,
			className: "text-center text-muted-foreground py-6",
			children: "Nothing to report here."
		}) }) : items.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "font-medium",
				children: m.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: m.category }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: m.batchNumber }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: formatDate(m.expiryDate) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: m.quantity }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: formatCurrency(m.quantity * m.purchasePrice) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { medicine: m }) })
		] }, m.id)) })] })
	});
}
//#endregion
export { ReportsPage as component };
