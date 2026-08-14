import { n as useMedicineStore, t as useCategoryStore } from "./_ssr/medicines-CiQi8zLD.mjs";
import { t as useAuditStore } from "./_ssr/audit-BX30pKCh.mjs";
import { g as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { I as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as useHydrated } from "./_ssr/use-theme-CaUrKXQz.mjs";
import { t as Button } from "./_ssr/input-BTXCllkk.mjs";
import { R as CalendarX, U as Activity, g as Pill, h as Plus, i as TriangleAlert, s as Tags } from "./_libs/lucide-react.mjs";
import { d as getStockStatus, l as formatDateTime, t as AppShell, u as getExpiryStatus } from "./_ssr/AppShell-_H6POerB.mjs";
import { a as StatCard, i as MonthlyStockAddedChart, n as ExpiryTrendChart, r as LowStockTrendChart, t as CategoryPieChart } from "./_ssr/Charts-Ci3yIbwP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.dashboard-BxIRy0Ng.js
var import_jsx_runtime = require_jsx_runtime();
function DashboardPage() {
	const hydrated = useHydrated();
	const medicines = useMedicineStore((s) => s.medicines);
	const categories = useCategoryStore((s) => s.categories);
	const audit = useAuditStore((s) => s.entries);
	const active = medicines.filter((m) => m.status === "active");
	const low = active.filter((m) => getStockStatus(m) === "low").length;
	const expired = active.filter((m) => getExpiryStatus(m.expiryDate) === "expired").length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Dashboard",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl font-bold",
						children: "Welcome back"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Here's your clinic's medicine inventory at a glance."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "lg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/medicines/new",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 h-4 w-4" }), " Add Medicine"]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Total Medicines",
							value: hydrated ? active.length : "—",
							icon: Pill,
							tone: "primary"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Low Stock",
							value: hydrated ? low : "—",
							icon: TriangleAlert,
							tone: "warning",
							hint: "Below minimum level"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Expired",
							value: hydrated ? expired : "—",
							icon: CalendarX,
							tone: "destructive",
							hint: "Past expiry date"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Categories",
							value: hydrated ? categories.length : "—",
							icon: Tags,
							tone: "success"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 lg:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthlyStockAddedChart, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpiryTrendChart, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LowStockTrendChart, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryPieChart, {})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border bg-card p-5 shadow-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-semibold",
								children: "Recent Activity"
							})]
						}), audit.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "No activity yet."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "divide-y",
							children: audit.slice(0, 6).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center justify-between py-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium capitalize",
										children: a.actor
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: a.action.replace("_", " ")
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: a.entityName
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: formatDateTime(a.timestamp)
								})]
							}, a.id))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border bg-card p-5 shadow-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarX, { className: "h-4 w-4 text-warning-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-semibold",
								children: "Expiring Soon"
							})]
						}), (() => {
							const list = active.filter((m) => getExpiryStatus(m.expiryDate) === "expiring-soon").slice(0, 6);
							if (list.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "No medicines expiring soon."
							});
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "divide-y",
								children: list.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center justify-between py-2 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/medicines/$id",
										params: { id: m.id },
										className: "font-medium hover:underline",
										children: m.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted-foreground",
										children: ["Batch ", m.batchNumber]
									})]
								}, m.id))
							});
						})()]
					})]
				})
			]
		})
	});
}
//#endregion
export { DashboardPage as component };
