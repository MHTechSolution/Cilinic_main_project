import { n as ApiError, r as api, t as API_ORIGIN } from "./client-y2i0EykH.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/medicines-CiQi8zLD.js
/** Fetches the clinic's whole inventory in one request. A single clinic's
* catalog is small enough (tens to low thousands of items) that paginating
* this in the UI isn't worth the complexity — MedicineTable already does
* its own client-side paging via TanStack Table. */
function listMedicines(status = "all") {
	const query = new URLSearchParams({
		status,
		limit: "2000",
		sortBy: "createdAt",
		sortOrder: "desc"
	});
	return api.get(`/medicines?${query.toString()}`);
}
function createMedicine(payload) {
	return api.post("/medicines", payload);
}
function updateMedicine(id, payload) {
	return api.put(`/medicines/${id}`, payload);
}
function archiveMedicine(id) {
	return api.patch(`/medicines/${id}/archive`);
}
function restoreMedicine(id) {
	return api.patch(`/medicines/${id}/restore`);
}
function deleteMedicine(id) {
	return api.delete(`/medicines/${id}`);
}
function adjustStock(id, delta, reason, note) {
	return api.post(`/medicines/${id}/stock-adjust`, {
		delta,
		reason,
		note
	});
}
function listStockHistory(id) {
	return api.get(`/medicines/${id}/stock-history`);
}
/** Resolves whatever the backend put in imagePath into something an <img>
* tag can use directly: a base64 data URL passes through unchanged, an
* absolute URL passes through unchanged, and a server-relative path (e.g.
* from a real file upload) gets the API's origin prefixed. */
function resolveImageUrl(path) {
	if (!path) return null;
	if (path.startsWith("data:") || /^https?:\/\//.test(path)) return path;
	if (path.startsWith("/")) return `${API_ORIGIN}${path}`;
	return path;
}
function toFrontendStockEntry(dto) {
	return {
		id: dto.id,
		date: dto.createdAt,
		delta: dto.quantity,
		reason: dto.reason,
		note: dto.note ?? void 0
	};
}
function toFrontendMedicine(dto, stockHistory = []) {
	return {
		id: dto.id,
		name: dto.medicineName,
		genericName: dto.genericName ?? "",
		brandName: dto.brandName ?? "",
		company: dto.company ?? "",
		manufacturer: dto.manufacturer ?? "",
		category: dto.category?.name ?? "",
		batchNumber: dto.batchNumber ?? "",
		mfgDate: dto.manufacturingDate ?? "",
		expiryDate: dto.expiryDate,
		purchasePrice: dto.purchasePrice,
		sellingPrice: dto.sellingPrice,
		quantity: dto.stockQuantity,
		minStockLevel: dto.minimumStock,
		unit: dto.unit ?? "",
		storageLocation: dto.storageLocation ?? "",
		supplierId: dto.supplierId ?? null,
		barcode: dto.barcode ?? "",
		description: dto.description ?? "",
		image: resolveImageUrl(dto.imagePath),
		status: dto.status,
		stockHistory,
		createdAt: dto.createdAt,
		updatedAt: dto.updatedAt
	};
}
function resolveCategoryId(categoryName, categories) {
	if (!categoryName) return null;
	return categories.find((c) => c.name === categoryName)?.id ?? null;
}
/** Full create payload — every field is present on the frontend form, so
* every field is mapped. `stockQuantity` IS included here: on create there
* is no prior history to protect, and the backend itself records the
* initial StockHistory entry when stockQuantity > 0. */
function toBackendCreatePayload(v, categories) {
	return {
		medicineName: v.name,
		genericName: v.genericName || null,
		brandName: v.brandName || null,
		company: v.company || null,
		manufacturer: v.manufacturer || null,
		categoryId: resolveCategoryId(v.category, categories),
		supplierId: v.supplierId,
		batchNumber: v.batchNumber || null,
		manufacturingDate: v.mfgDate || null,
		expiryDate: v.expiryDate,
		purchasePrice: v.purchasePrice,
		sellingPrice: v.sellingPrice,
		stockQuantity: v.quantity,
		minimumStock: v.minStockLevel,
		unit: v.unit || null,
		storageLocation: v.storageLocation || null,
		barcode: v.barcode || null,
		description: v.description || null,
		imagePath: v.image
	};
}
/** Partial update payload. Deliberately never includes `stockQuantity` —
* the backend blocks editing it via PUT (it must go through the
* stock-adjust endpoint so StockHistory stays accurate). The medicines
* store's `update()` action detects a quantity change in the patch and
* issues a separate stock-adjust call for it, so nothing is silently
* dropped from the user's perspective. */
function toBackendUpdatePayload(patch, categories) {
	const out = {};
	if (patch.name !== void 0) out.medicineName = patch.name;
	if (patch.genericName !== void 0) out.genericName = patch.genericName || null;
	if (patch.brandName !== void 0) out.brandName = patch.brandName || null;
	if (patch.company !== void 0) out.company = patch.company || null;
	if (patch.manufacturer !== void 0) out.manufacturer = patch.manufacturer || null;
	if (patch.category !== void 0) out.categoryId = resolveCategoryId(patch.category, categories);
	if (patch.supplierId !== void 0) out.supplierId = patch.supplierId;
	if (patch.batchNumber !== void 0) out.batchNumber = patch.batchNumber || null;
	if (patch.mfgDate !== void 0) out.manufacturingDate = patch.mfgDate || null;
	if (patch.expiryDate !== void 0) out.expiryDate = patch.expiryDate;
	if (patch.purchasePrice !== void 0) out.purchasePrice = patch.purchasePrice;
	if (patch.sellingPrice !== void 0) out.sellingPrice = patch.sellingPrice;
	if (patch.minStockLevel !== void 0) out.minimumStock = patch.minStockLevel;
	if (patch.unit !== void 0) out.unit = patch.unit || null;
	if (patch.storageLocation !== void 0) out.storageLocation = patch.storageLocation || null;
	if (patch.barcode !== void 0) out.barcode = patch.barcode || null;
	if (patch.description !== void 0) out.description = patch.description || null;
	if (patch.image !== void 0) out.imagePath = patch.image;
	return out;
}
function listCategories() {
	return api.get("/categories");
}
function createCategory(payload) {
	return api.post("/categories", payload);
}
function updateCategory(id, payload) {
	return api.put(`/categories/${id}`, payload);
}
function deleteCategory(id) {
	return api.delete(`/categories/${id}`);
}
function toFrontendCategory(dto) {
	return {
		id: dto.id,
		name: dto.name,
		description: dto.description ?? void 0,
		createdAt: dto.createdAt
	};
}
function errorMessage$1(err, fallback) {
	return err instanceof ApiError ? err.message : fallback;
}
var useCategoryStore = create()((set, get) => ({
	categories: [],
	isLoading: false,
	error: null,
	fetchAll: async () => {
		set({
			isLoading: true,
			error: null
		});
		try {
			set({
				categories: (await listCategories()).map(toFrontendCategory),
				isLoading: false
			});
		} catch (err) {
			const message = errorMessage$1(err, "Failed to load categories");
			set({
				isLoading: false,
				error: message
			});
			toast.error(message);
		}
	},
	add: async (name, description) => {
		try {
			const created = await createCategory({
				name,
				description: description || null
			});
			set((s) => ({ categories: [toFrontendCategory(created), ...s.categories] }));
			toast.success("Category added");
		} catch (err) {
			toast.error(errorMessage$1(err, "Failed to add category"));
		}
	},
	update: async (id, patch) => {
		const previous = get().categories;
		set((s) => ({ categories: s.categories.map((c) => c.id === id ? {
			...c,
			...patch
		} : c) }));
		try {
			const updated = await updateCategory(id, {
				name: patch.name,
				description: patch.description ?? null
			});
			set((s) => ({ categories: s.categories.map((c) => c.id === id ? toFrontendCategory(updated) : c) }));
			toast.success("Category updated");
		} catch (err) {
			set({ categories: previous });
			toast.error(errorMessage$1(err, "Failed to update category"));
		}
	},
	remove: async (id) => {
		const previous = get().categories;
		set((s) => ({ categories: s.categories.filter((c) => c.id !== id) }));
		try {
			await deleteCategory(id);
			toast.success("Category deleted");
		} catch (err) {
			set({ categories: previous });
			toast.error(errorMessage$1(err, "Failed to delete category"));
		}
	}
}));
function errorMessage(err, fallback) {
	return err instanceof ApiError ? err.message : fallback;
}
function categoryRefs() {
	return useCategoryStore.getState().categories.map((c) => ({
		id: c.id,
		name: c.name
	}));
}
var useMedicineStore = create()((set, get) => ({
	medicines: [],
	isLoading: false,
	error: null,
	fetchAll: async () => {
		set({
			isLoading: true,
			error: null
		});
		try {
			const list = await listMedicines("all");
			set({
				medicines: list.map((dto) => toFrontendMedicine(dto)),
				isLoading: false
			});
			const histories = await Promise.all(list.map((dto) => listStockHistory(dto.id).then((entries) => ({
				id: dto.id,
				entries: entries.map(toFrontendStockEntry)
			})).catch(() => ({
				id: dto.id,
				entries: []
			}))));
			const historyMap = new Map(histories.map((h) => [h.id, h.entries]));
			set((s) => ({ medicines: s.medicines.map((m) => ({
				...m,
				stockHistory: historyMap.get(m.id) ?? m.stockHistory
			})) }));
		} catch (err) {
			const message = errorMessage(err, "Failed to load medicines");
			set({
				isLoading: false,
				error: message
			});
			toast.error(message);
		}
	},
	add: async (m) => {
		const fieldSet = m;
		try {
			const created = await createMedicine(toBackendCreatePayload(fieldSet, categoryRefs()));
			const frontendMedicine = toFrontendMedicine(created, await listStockHistory(created.id).then((entries) => entries.map(toFrontendStockEntry)).catch(() => []));
			set((s) => ({ medicines: [frontendMedicine, ...s.medicines] }));
			return frontendMedicine;
		} catch (err) {
			toast.error(errorMessage(err, "Failed to add medicine"));
			throw err;
		}
	},
	update: async (id, patch) => {
		const previous = get().medicines;
		const existing = previous.find((m) => m.id === id);
		if (!existing) return;
		set((s) => ({ medicines: s.medicines.map((m) => m.id === id ? {
			...m,
			...patch,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		} : m) }));
		try {
			const payload = toBackendUpdatePayload(patch, categoryRefs());
			let latest = existing;
			if (Object.keys(payload).length > 0) latest = toFrontendMedicine(await updateMedicine(id, payload), existing.stockHistory);
			if (patch.quantity !== void 0 && patch.quantity !== existing.quantity) latest = toFrontendMedicine(await adjustStock(id, patch.quantity - existing.quantity, "Correction", "Adjusted via Edit Medicine form"), await listStockHistory(id).then((entries) => entries.map(toFrontendStockEntry)).catch(() => latest.stockHistory));
			set((s) => ({ medicines: s.medicines.map((m) => m.id === id ? latest : m) }));
			toast.success("Medicine updated");
		} catch (err) {
			set({ medicines: previous });
			toast.error(errorMessage(err, "Failed to update medicine"));
		}
	},
	archive: async (id) => {
		const previous = get().medicines;
		const existing = previous.find((m) => m.id === id);
		set((s) => ({ medicines: s.medicines.map((m) => m.id === id ? {
			...m,
			status: "archived"
		} : m) }));
		try {
			await archiveMedicine(id);
			toast.success(existing ? `${existing.name} archived` : "Medicine archived");
		} catch (err) {
			set({ medicines: previous });
			toast.error(errorMessage(err, "Failed to archive medicine"));
		}
	},
	restore: async (id) => {
		const previous = get().medicines;
		const existing = previous.find((m) => m.id === id);
		set((s) => ({ medicines: s.medicines.map((m) => m.id === id ? {
			...m,
			status: "active"
		} : m) }));
		try {
			await restoreMedicine(id);
			toast.success(existing ? `${existing.name} restored` : "Medicine restored");
		} catch (err) {
			set({ medicines: previous });
			toast.error(errorMessage(err, "Failed to restore medicine"));
		}
	},
	remove: async (id) => {
		const previous = get().medicines;
		const existing = previous.find((m) => m.id === id);
		set((s) => ({ medicines: s.medicines.filter((m) => m.id !== id) }));
		try {
			await deleteMedicine(id);
			toast.success(existing ? `${existing.name} deleted` : "Medicine deleted");
		} catch (err) {
			set({ medicines: previous });
			toast.error(errorMessage(err, "Failed to delete medicine — only archived medicines can be permanently deleted"));
		}
	},
	adjustStock: async (id, delta, reason, note) => {
		const previous = get().medicines;
		const existing = previous.find((m) => m.id === id);
		if (!existing) return;
		set((s) => ({ medicines: s.medicines.map((m) => m.id === id ? {
			...m,
			quantity: Math.max(0, m.quantity + delta),
			stockHistory: [{
				id: `pending_${Date.now()}`,
				date: (/* @__PURE__ */ new Date()).toISOString(),
				delta,
				reason,
				note
			}, ...m.stockHistory]
		} : m) }));
		try {
			const updatedDto = await adjustStock(id, delta, reason, note);
			const history = await listStockHistory(id).then((entries) => entries.map(toFrontendStockEntry)).catch(() => existing.stockHistory);
			set((s) => ({ medicines: s.medicines.map((m) => m.id === id ? toFrontendMedicine(updatedDto, history) : m) }));
			toast.success(`Stock ${delta > 0 ? "increased" : "decreased"} by ${Math.abs(delta)}`);
		} catch (err) {
			set({ medicines: previous });
			toast.error(errorMessage(err, "Failed to adjust stock"));
		}
	},
	getById: (id) => get().medicines.find((m) => m.id === id)
}));
//#endregion
export { useMedicineStore as n, useCategoryStore as t };
