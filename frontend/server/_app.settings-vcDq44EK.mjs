import { t as useSettingsStore } from "./_ssr/settings-CdzSJ7kS.mjs";
import { I as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as Input, t as Button } from "./_ssr/input-BTXCllkk.mjs";
import { t as AppShell } from "./_ssr/AppShell-_H6POerB.mjs";
import { t as Label } from "./_ssr/label-CMVihPD1.mjs";
import { r as settingsSchema } from "./_ssr/schemas-DkvNV5FR.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./_ssr/select-C61vc9uD.mjs";
import { t as ImageUploader } from "./_ssr/ImageUploader-2m4-DUSr.mjs";
import { n as Controller, r as useForm, t as u } from "./_libs/@hookform/resolvers+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.settings-vcDq44EK.js
var import_jsx_runtime = require_jsx_runtime();
function SettingsPage() {
	const settings = useSettingsStore();
	const { register, handleSubmit, control, formState: { errors } } = useForm({
		resolver: u(settingsSchema),
		defaultValues: {
			clinicName: settings.clinicName,
			logo: settings.logo,
			managerName: settings.managerName,
			phone: settings.phone,
			email: settings.email,
			address: settings.address,
			theme: settings.theme,
			language: settings.language
		}
	});
	function onSubmit(v) {
		settings.update(v);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Settings",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-3xl space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-bold",
				children: "Clinic Settings"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Update your clinic information and preferences."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit(onSubmit),
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "Clinic",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Clinic Name",
								error: errors.clinicName?.message,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									placeholder: "Enter clinic name",
									...register("clinicName")
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Address",
								error: errors.address?.message,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									placeholder: "Street, City",
									...register("address")
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "mb-2 block text-sm font-medium",
									children: "Clinic Logo"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Controller, {
									control,
									name: "logo",
									render: ({ field }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageUploader, {
										value: field.value,
										onChange: field.onChange
									})
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "Manager",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Manager Name",
								error: errors.managerName?.message,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									placeholder: "Enter name",
									...register("managerName")
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Phone",
								error: errors.phone?.message,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									placeholder: "+92 300 0000000",
									...register("phone")
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Email",
								error: errors.email?.message,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									placeholder: "manager@clinic.test",
									...register("email")
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "Preferences",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Theme",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Controller, {
								control,
								name: "theme",
								render: ({ field }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: field.value,
									onValueChange: field.onChange,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "light",
											children: "Light"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "dark",
											children: "Dark"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "system",
											children: "System"
										})
									] })]
								})
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Language",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Controller, {
								control,
								name: "language",
								render: ({ field }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: field.value,
									onValueChange: field.onChange,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "English",
											children: "English"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "Urdu",
											children: "Urdu"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "Arabic",
											children: "Arabic"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "Spanish",
											children: "Spanish"
										})
									] })]
								})
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							size: "lg",
							children: "Save Settings"
						})
					})
				]
			})]
		})
	});
}
function Section({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border bg-card p-5 shadow-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "mb-4 text-sm font-semibold",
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
//#endregion
export { SettingsPage as component };
