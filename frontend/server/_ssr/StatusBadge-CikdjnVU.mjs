import { I as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as cn } from "./input-BTXCllkk.mjs";
import { d as getStockStatus, u as getExpiryStatus } from "./AppShell-_H6POerB.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/StatusBadge-CikdjnVU.js
var import_jsx_runtime = require_jsx_runtime();
function StatusBadge({ medicine }) {
	const expiry = getExpiryStatus(medicine.expiryDate);
	const stock = getStockStatus(medicine);
	if (medicine.status === "archived") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
		className: "bg-muted text-muted-foreground",
		children: "Archived"
	});
	if (expiry === "expired") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
		className: "bg-destructive/10 text-destructive",
		children: "🔴 Expired"
	});
	if (stock === "out") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
		className: "bg-muted text-muted-foreground",
		children: "Out of Stock"
	});
	if (stock === "low") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
		className: "bg-warning/15 text-warning-foreground",
		children: "⚠ Low Stock"
	});
	if (expiry === "expiring-soon") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
		className: "bg-warning/15 text-warning-foreground",
		children: "🟡 Expiring Soon"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
		className: "bg-success/15 text-success-foreground",
		children: "In Stock"
	});
}
function Chip({ children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium", className),
		children
	});
}
//#endregion
export { StatusBadge as t };
