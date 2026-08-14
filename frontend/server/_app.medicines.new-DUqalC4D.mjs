import { n as toast } from "./_libs/sonner.mjs";
import { n as useMedicineStore } from "./_ssr/medicines-CiQi8zLD.mjs";
import { v as useNavigate } from "./_libs/@tanstack/react-router+[...].mjs";
import { I as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./_ssr/input-BTXCllkk.mjs";
import { V as ArrowLeft } from "./_libs/lucide-react.mjs";
import { t as AppShell } from "./_ssr/AppShell-_H6POerB.mjs";
import { t as MedicineForm } from "./_ssr/MedicineForm-t8xlbM08.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.medicines.new-DUqalC4D.js
var import_jsx_runtime = require_jsx_runtime();
function NewMedicinePage() {
	const add = useMedicineStore((s) => s.add);
	const navigate = useNavigate();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Add Medicine",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-5xl space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						size: "sm",
						onClick: () => navigate({ to: "/medicines" }),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "mr-1 h-4 w-4" }), " Back"]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-bold",
					children: "New Medicine"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Fill in every field to add a medicine to your clinic's inventory."
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MedicineForm, {
					submitLabel: "Add Medicine",
					onSubmit: async (v) => {
						try {
							const created = await add({
								...v,
								mfgDate: new Date(v.mfgDate).toISOString(),
								expiryDate: new Date(v.expiryDate).toISOString()
							});
							toast.success(`${created.name} added`);
							navigate({ to: "/medicines" });
						} catch {}
					}
				})
			]
		})
	});
}
//#endregion
export { NewMedicinePage as component };
