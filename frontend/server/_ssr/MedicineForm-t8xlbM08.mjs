import { t as useCategoryStore } from "./medicines-CiQi8zLD.mjs";
import { t as useSupplierStore } from "./suppliers-3lBzYLKj.mjs";
import { I as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as Input, t as Button } from "./input-BTXCllkk.mjs";
import { t as Label } from "./label-CMVihPD1.mjs";
import { t as Textarea } from "./textarea-BrDVxFRM.mjs";
import { n as medicineSchema } from "./schemas-DkvNV5FR.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-C61vc9uD.mjs";
import { t as ImageUploader } from "./ImageUploader-2m4-DUSr.mjs";
import { n as Controller, r as useForm, t as u } from "../_libs/@hookform/resolvers+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/MedicineForm-t8xlbM08.js
var import_jsx_runtime = require_jsx_runtime();
var units = [
	"Tablet",
	"Capsule",
	"Bottle",
	"Tube",
	"Inhaler",
	"Injection",
	"Sachet",
	"Box"
];
function MedicineForm({ defaultValues, onSubmit, submitLabel = "Save Medicine" }) {
	const categories = useCategoryStore((s) => s.categories);
	const suppliers = useSupplierStore((s) => s.suppliers);
	const { register, handleSubmit, control, formState: { errors, isSubmitting } } = useForm({
		resolver: u(medicineSchema),
		defaultValues: {
			name: "",
			genericName: "",
			brandName: "",
			company: "",
			manufacturer: "",
			category: "",
			batchNumber: "",
			mfgDate: "",
			expiryDate: "",
			purchasePrice: 0,
			sellingPrice: 0,
			quantity: 0,
			minStockLevel: 0,
			unit: "",
			storageLocation: "",
			supplierId: null,
			barcode: "",
			description: "",
			image: null,
			...defaultValues
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: handleSubmit(onSubmit),
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				title: "Basic Information",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Medicine Name",
						error: errors.name?.message,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							placeholder: "Enter medicine name",
							...register("name")
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Generic Name",
						error: errors.genericName?.message,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							placeholder: "e.g. Paracetamol",
							...register("genericName")
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Brand Name",
						error: errors.brandName?.message,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							placeholder: "e.g. Panadol",
							...register("brandName")
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Company",
						error: errors.company?.message,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							placeholder: "Enter company name",
							...register("company")
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Manufacturer",
						error: errors.manufacturer?.message,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							placeholder: "Enter manufacturer name",
							...register("manufacturer")
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				title: "Classification",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Category",
						error: errors.category?.message,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Controller, {
							control,
							name: "category",
							render: ({ field }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: field.value,
								onValueChange: field.onChange,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select category" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: c.name,
									children: c.name
								}, c.id)) })]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Unit",
						error: errors.unit?.message,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Controller, {
							control,
							name: "unit",
							render: ({ field }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: field.value,
								onValueChange: field.onChange,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select unit" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: units.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: u,
									children: u
								}, u)) })]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Barcode",
						error: errors.barcode?.message,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							placeholder: "Scan or enter barcode",
							...register("barcode")
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				title: "Batch & Dates",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Batch Number",
						error: errors.batchNumber?.message,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							placeholder: "Enter batch number",
							...register("batchNumber")
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Manufacturing Date",
						error: errors.mfgDate?.message,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "date",
							...register("mfgDate")
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Expiry Date",
						error: errors.expiryDate?.message,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "date",
							...register("expiryDate")
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				title: "Pricing",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Purchase Price",
					error: errors.purchasePrice?.message,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "number",
						step: "0.01",
						placeholder: "0.00",
						...register("purchasePrice")
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Selling Price",
					error: errors.sellingPrice?.message,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "number",
						step: "0.01",
						placeholder: "0.00",
						...register("sellingPrice")
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				title: "Stock & Logistics",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Quantity in Stock",
						error: errors.quantity?.message,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							placeholder: "0",
							...register("quantity")
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Minimum Stock Level",
						error: errors.minStockLevel?.message,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							placeholder: "0",
							...register("minStockLevel")
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Storage Location",
						error: errors.storageLocation?.message,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							placeholder: "e.g. Shelf A1 / Fridge",
							...register("storageLocation")
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Supplier",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Controller, {
							control,
							name: "supplierId",
							render: ({ field }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: field.value ?? "none",
								onValueChange: (v) => field.onChange(v === "none" ? null : v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select supplier" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "none",
									children: "— None —"
								}), suppliers.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
									value: s.id,
									children: [
										s.name,
										" · ",
										s.company
									]
								}, s.id))] })]
							})
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				title: "Media & Description",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						className: "mb-2 block text-sm font-medium",
						children: "Medicine Image"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Controller, {
						control,
						name: "image",
						render: ({ field }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageUploader, {
							value: field.value,
							onChange: field.onChange
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						className: "mb-2 block text-sm font-medium",
						children: "Description"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						placeholder: "Enter description, dosage, usage notes…",
						rows: 4,
						...register("description")
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-end gap-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: isSubmitting,
					size: "lg",
					children: submitLabel
				})
			})
		]
	});
}
function Section({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border bg-card p-5 shadow-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "mb-4 text-sm font-semibold text-foreground",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 md:grid-cols-2",
			children
		})]
	});
}
function Field({ label, error, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				className: "text-sm font-medium",
				children: label
			}),
			children,
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-destructive",
				children: error
			})
		]
	});
}
function medicineToFormValues(m) {
	return {
		name: m.name,
		genericName: m.genericName,
		brandName: m.brandName,
		company: m.company,
		manufacturer: m.manufacturer,
		category: m.category,
		batchNumber: m.batchNumber,
		mfgDate: m.mfgDate.slice(0, 10),
		expiryDate: m.expiryDate.slice(0, 10),
		purchasePrice: m.purchasePrice,
		sellingPrice: m.sellingPrice,
		quantity: m.quantity,
		minStockLevel: m.minStockLevel,
		unit: m.unit,
		storageLocation: m.storageLocation,
		supplierId: m.supplierId,
		barcode: m.barcode,
		description: m.description,
		image: m.image
	};
}
//#endregion
export { medicineToFormValues as n, MedicineForm as t };
