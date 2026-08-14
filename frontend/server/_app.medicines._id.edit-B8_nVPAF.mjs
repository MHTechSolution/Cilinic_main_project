import { n as useMedicineStore } from "./_ssr/medicines-CiQi8zLD.mjs";
import { v as useNavigate } from "./_libs/@tanstack/react-router+[...].mjs";
import { I as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./_ssr/input-BTXCllkk.mjs";
import { V as ArrowLeft } from "./_libs/lucide-react.mjs";
import { t as AppShell } from "./_ssr/AppShell-_H6POerB.mjs";
import { t as Route } from "./_app.medicines._id.edit-DJkr4Occ.mjs";
import { n as medicineToFormValues, t as MedicineForm } from "./_ssr/MedicineForm-t8xlbM08.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.medicines._id.edit-B8_nVPAF.js
var import_jsx_runtime = require_jsx_runtime();
function EditMedicinePage() {
	const { id } = Route.useParams();
	const medicine = useMedicineStore((s) => s.medicines.find((m) => m.id === id));
	const update = useMedicineStore((s) => s.update);
	const navigate = useNavigate();
	if (!medicine) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Edit Medicine",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted-foreground",
			children: "Medicine not found."
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Edit Medicine",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-5xl space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					size: "sm",
					onClick: () => navigate({
						to: "/medicines/$id",
						params: { id }
					}),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "mr-1 h-4 w-4" }), " Back"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "text-2xl font-bold",
					children: ["Edit ", medicine.name]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Update the medicine details below."
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MedicineForm, {
					defaultValues: medicineToFormValues(medicine),
					submitLabel: "Save Changes",
					onSubmit: async (v) => {
						await update(id, {
							...v,
							mfgDate: new Date(v.mfgDate).toISOString(),
							expiryDate: new Date(v.expiryDate).toISOString()
						});
						navigate({
							to: "/medicines/$id",
							params: { id }
						});
					}
				})
			]
		})
	});
}
//#endregion
export { EditMedicinePage as component };
