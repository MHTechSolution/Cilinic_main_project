import { n as ApiError, r as api } from "./client-y2i0EykH.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/suppliers-3lBzYLKj.js
function listSuppliers() {
	return api.get("/suppliers");
}
function createSupplier(payload) {
	return api.post("/suppliers", payload);
}
function updateSupplier(id, payload) {
	return api.put(`/suppliers/${id}`, payload);
}
function deleteSupplier(id) {
	return api.delete(`/suppliers/${id}`);
}
function toFrontendSupplier(dto) {
	return {
		id: dto.id,
		name: dto.supplierName,
		company: dto.company ?? "",
		phone: dto.phone ?? "",
		email: dto.email ?? "",
		address: dto.address ?? "",
		notes: dto.notes ?? "",
		createdAt: dto.createdAt
	};
}
function toBackendSupplierPayload(v) {
	return {
		supplierName: v.name,
		company: v.company || null,
		phone: v.phone || null,
		email: v.email || null,
		address: v.address || null,
		notes: v.notes || null
	};
}
function errorMessage(err, fallback) {
	return err instanceof ApiError ? err.message : fallback;
}
var useSupplierStore = create()((set, get) => ({
	suppliers: [],
	isLoading: false,
	error: null,
	fetchAll: async () => {
		set({
			isLoading: true,
			error: null
		});
		try {
			set({
				suppliers: (await listSuppliers()).map(toFrontendSupplier),
				isLoading: false
			});
		} catch (err) {
			const message = errorMessage(err, "Failed to load suppliers");
			set({
				isLoading: false,
				error: message
			});
			toast.error(message);
		}
	},
	add: async (s) => {
		try {
			const created = await createSupplier(toBackendSupplierPayload(s));
			set((st) => ({ suppliers: [toFrontendSupplier(created), ...st.suppliers] }));
			toast.success("Supplier added");
		} catch (err) {
			toast.error(errorMessage(err, "Failed to add supplier"));
		}
	},
	update: async (id, patch) => {
		const previous = get().suppliers;
		set((st) => ({ suppliers: st.suppliers.map((x) => x.id === id ? {
			...x,
			...patch
		} : x) }));
		try {
			const updated = await updateSupplier(id, toBackendSupplierPayload({
				...get().suppliers.find((x) => x.id === id),
				...patch
			}));
			set((st) => ({ suppliers: st.suppliers.map((x) => x.id === id ? toFrontendSupplier(updated) : x) }));
			toast.success("Supplier updated");
		} catch (err) {
			set({ suppliers: previous });
			toast.error(errorMessage(err, "Failed to update supplier"));
		}
	},
	remove: async (id) => {
		const previous = get().suppliers;
		set((st) => ({ suppliers: st.suppliers.filter((x) => x.id !== id) }));
		try {
			await deleteSupplier(id);
			toast.success("Supplier deleted");
		} catch (err) {
			set({ suppliers: previous });
			toast.error(errorMessage(err, "Failed to delete supplier"));
		}
	},
	getById: (id) => get().suppliers.find((s) => s.id === id)
}));
//#endregion
export { useSupplierStore as t };
