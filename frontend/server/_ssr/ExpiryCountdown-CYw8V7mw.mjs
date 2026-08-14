import { I as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as cn } from "./input-BTXCllkk.mjs";
import { g as Pill } from "../_libs/lucide-react.mjs";
import { o as expiryCountdownLabel, u as getExpiryStatus } from "./AppShell-_H6POerB.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ExpiryCountdown-CYw8V7mw.js
var import_jsx_runtime = require_jsx_runtime();
function MedicineImage({ src, alt, className }) {
	if (!src) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("flex items-center justify-center rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 text-primary", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { className: "h-1/2 w-1/2 opacity-60" })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src,
		alt,
		className: cn("rounded-lg object-cover", className),
		loading: "lazy"
	});
}
function ExpiryCountdown({ date, className }) {
	const status = getExpiryStatus(date);
	const label = expiryCountdownLabel(date);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium", status === "expired" ? "bg-destructive/10 text-destructive border-destructive/30" : status === "expiring-soon" ? "bg-warning/15 text-warning-foreground border-warning/40" : "bg-muted text-muted-foreground border-transparent", className),
		children: [
			status === "expired" ? "🔴" : status === "expiring-soon" ? "🟡" : "🟢",
			" ",
			label
		]
	});
}
//#endregion
export { MedicineImage as n, ExpiryCountdown as t };
