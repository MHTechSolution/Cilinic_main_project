import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as useMedicineStore } from "./medicines-CiQi8zLD.mjs";
import { I as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as cn } from "./input-BTXCllkk.mjs";
import { n as format, r as startOfMonth, t as subMonths } from "../_libs/date-fns.mjs";
import { d as getStockStatus, u as getExpiryStatus } from "./AppShell-_H6POerB.mjs";
import { a as XAxis, c as Bar, d as ResponsiveContainer, f as Tooltip, i as YAxis, l as Pie, n as BarChart, o as Line, p as Legend, r as LineChart, s as CartesianGrid, t as PieChart, u as Cell } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Charts-Ci3yIbwP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function StatCard({ label, value, icon: Icon, tone = "primary", hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border bg-card p-5 shadow-sm transition hover:shadow-md",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm font-medium text-muted-foreground",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: cn("flex h-9 w-9 items-center justify-center rounded-lg", {
						primary: "bg-primary/10 text-primary",
						warning: "bg-warning/15 text-warning-foreground",
						destructive: "bg-destructive/10 text-destructive",
						success: "bg-success/15 text-success-foreground"
					}[tone]),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 text-3xl font-bold tabular-nums",
				children: value
			}),
			hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-1 text-xs text-muted-foreground",
				children: hint
			})
		]
	});
}
var chartColors = [
	"var(--color-chart-1)",
	"var(--color-chart-2)",
	"var(--color-chart-3)",
	"var(--color-chart-4)",
	"var(--color-chart-5)"
];
function ChartCard({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border bg-card p-4 shadow-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "mb-3 text-sm font-semibold",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-64",
			children
		})]
	});
}
function MonthlyStockAddedChart() {
	const medicines = useMedicineStore((s) => s.medicines);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartCard, {
		title: "Monthly Stock Added",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
				data: (0, import_react.useMemo)(() => {
					const months = [];
					for (let i = 5; i >= 0; i--) {
						const d = startOfMonth(subMonths(/* @__PURE__ */ new Date(), i));
						months.push({
							label: format(d, "MMM"),
							key: format(d, "yyyy-MM"),
							added: 0
						});
					}
					const map = new Map(months.map((m) => [m.key, m]));
					medicines.forEach((m) => m.stockHistory.forEach((h) => {
						if (h.delta <= 0) return;
						const key = format(new Date(h.date), "yyyy-MM");
						const row = map.get(key);
						if (row) row.added += h.delta;
					}));
					return months;
				}, [medicines]),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						strokeDasharray: "3 3",
						opacity: .3
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "label",
						stroke: "var(--color-muted-foreground)",
						fontSize: 12
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						stroke: "var(--color-muted-foreground)",
						fontSize: 12
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
						background: "var(--color-popover)",
						border: "1px solid var(--color-border)",
						borderRadius: 8
					} }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						dataKey: "added",
						fill: "var(--color-chart-1)",
						radius: [
							6,
							6,
							0,
							0
						]
					})
				]
			})
		})
	});
}
function LowStockTrendChart() {
	const medicines = useMedicineStore((s) => s.medicines);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartCard, {
		title: "Low Stock Trend",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
				data: (0, import_react.useMemo)(() => {
					return Array.from({ length: 6 }).map((_, i) => {
						const seed = medicines.length + i * 3;
						return {
							label: format(subMonths(/* @__PURE__ */ new Date(), 5 - i), "MMM"),
							low: Math.max(0, Math.round(seed % 7 + medicines.filter((m) => getStockStatus(m) === "low").length * (.6 + i * .1)))
						};
					});
				}, [medicines]),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						strokeDasharray: "3 3",
						opacity: .3
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "label",
						stroke: "var(--color-muted-foreground)",
						fontSize: 12
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						stroke: "var(--color-muted-foreground)",
						fontSize: 12
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
						background: "var(--color-popover)",
						border: "1px solid var(--color-border)",
						borderRadius: 8
					} }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
						type: "monotone",
						dataKey: "low",
						stroke: "var(--color-chart-3)",
						strokeWidth: 2,
						dot: { r: 3 }
					})
				]
			})
		})
	});
}
function ExpiryTrendChart() {
	const medicines = useMedicineStore((s) => s.medicines);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartCard, {
		title: "Expiry Trend",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
				data: (0, import_react.useMemo)(() => {
					return Array.from({ length: 6 }).map((_, i) => ({
						label: format(subMonths(/* @__PURE__ */ new Date(), 5 - i), "MMM"),
						expiring: Math.max(0, Math.round(medicines.filter((m) => getExpiryStatus(m.expiryDate) === "expiring-soon").length * (.5 + i * .15))),
						expired: Math.max(0, Math.round(medicines.filter((m) => getExpiryStatus(m.expiryDate) === "expired").length * (.4 + i * .1)))
					}));
				}, [medicines]),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						strokeDasharray: "3 3",
						opacity: .3
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "label",
						stroke: "var(--color-muted-foreground)",
						fontSize: 12
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						stroke: "var(--color-muted-foreground)",
						fontSize: 12
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
						background: "var(--color-popover)",
						border: "1px solid var(--color-border)",
						borderRadius: 8
					} }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
						type: "monotone",
						dataKey: "expiring",
						stroke: "var(--color-chart-3)",
						strokeWidth: 2
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
						type: "monotone",
						dataKey: "expired",
						stroke: "var(--color-chart-4)",
						strokeWidth: 2
					})
				]
			})
		})
	});
}
function CategoryPieChart() {
	const medicines = useMedicineStore((s) => s.medicines);
	const data = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		medicines.filter((m) => m.status === "active").forEach((m) => map.set(m.category, (map.get(m.category) ?? 0) + 1));
		return Array.from(map, ([name, value]) => ({
			name,
			value
		}));
	}, [medicines]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartCard, {
		title: "Medicines by Category",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
					data,
					dataKey: "value",
					nameKey: "name",
					cx: "35%",
					cy: "50%",
					innerRadius: 45,
					outerRadius: 80,
					paddingAngle: 2,
					children: data.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: chartColors[i % chartColors.length] }, i))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
					background: "var(--color-popover)",
					border: "1px solid var(--color-border)",
					borderRadius: 8
				} }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
					layout: "vertical",
					align: "right",
					verticalAlign: "middle",
					wrapperStyle: {
						fontSize: 12,
						lineHeight: "18px"
					}
				})
			] })
		})
	});
}
//#endregion
export { StatCard as a, MonthlyStockAddedChart as i, ExpiryTrendChart as n, LowStockTrendChart as r, CategoryPieChart as t };
