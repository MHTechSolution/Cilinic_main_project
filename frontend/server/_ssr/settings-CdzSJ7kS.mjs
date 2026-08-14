import { n as ApiError, r as api } from "./client-y2i0EykH.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-CdzSJ7kS.js
function getSettings() {
	return api.get("/settings");
}
function updateSettings(payload) {
	return api.put("/settings", payload);
}
function toFrontendSettings(dto) {
	return {
		clinicName: dto.clinicName,
		logo: dto.logoPath ?? null,
		managerName: dto.managerName,
		phone: dto.phone,
		email: dto.email,
		address: dto.address,
		theme: dto.theme,
		language: dto.language
	};
}
function toBackendSettingsPayload(patch) {
	const out = {};
	if (patch.clinicName !== void 0) out.clinicName = patch.clinicName;
	if (patch.managerName !== void 0) out.managerName = patch.managerName;
	if (patch.phone !== void 0) out.phone = patch.phone;
	if (patch.email !== void 0) out.email = patch.email;
	if (patch.address !== void 0) out.address = patch.address;
	if (patch.logo !== void 0) out.logoPath = patch.logo;
	if (patch.theme !== void 0) out.theme = patch.theme;
	if (patch.language !== void 0) out.language = patch.language;
	return out;
}
function errorMessage(err, fallback) {
	return err instanceof ApiError ? err.message : fallback;
}
var DEFAULTS = {
	clinicName: "MediCare Clinic",
	logo: null,
	managerName: "Clinic Manager",
	phone: "",
	email: "",
	address: "",
	theme: "system",
	language: "English"
};
var useSettingsStore = create()((set, get) => ({
	...DEFAULTS,
	isLoading: false,
	error: null,
	fetchAll: async () => {
		set({
			isLoading: true,
			error: null
		});
		try {
			set({
				...toFrontendSettings(await getSettings()),
				isLoading: false
			});
		} catch (err) {
			set({
				isLoading: false,
				error: errorMessage(err, "Failed to load settings")
			});
		}
	},
	update: async (patch) => {
		const previous = { ...get() };
		set(patch);
		try {
			set(toFrontendSettings(await updateSettings(toBackendSettingsPayload(patch))));
			toast.success("Settings saved");
		} catch (err) {
			set(previous);
			toast.error(errorMessage(err, "Failed to save settings"));
		}
	}
}));
//#endregion
export { useSettingsStore as t };
