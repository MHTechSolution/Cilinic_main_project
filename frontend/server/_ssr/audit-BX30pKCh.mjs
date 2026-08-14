import { r as api } from "./client-y2i0EykH.mjs";
import { n as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/audit-BX30pKCh.js
/** Fetches the most recent audit trail entries. The Dashboard's "Recent
* Activity" widget and the medicine detail "Timeline" both filter this
* client-side, so one reasonably-sized fetch covers both. */
function listAuditLogs(limit = 300) {
	const query = new URLSearchParams({ limit: String(limit) });
	return api.get(`/audit-logs?${query.toString()}`);
}
function safeParseDetails(details) {
	if (!details) return void 0;
	try {
		return JSON.parse(details);
	} catch {
		return;
	}
}
function toFrontendAuditEntry(dto) {
	const meta = safeParseDetails(dto.details);
	const entityName = meta?.medicineName ?? meta?.name ?? meta?.email ?? "";
	return {
		id: dto.id,
		actor: dto.user,
		action: dto.action,
		entity: dto.entity,
		entityId: dto.entityId,
		entityName,
		timestamp: dto.createdAt,
		meta
	};
}
var useAuditStore = create()((set) => ({
	entries: [],
	isLoading: false,
	error: null,
	fetchAll: async () => {
		set({
			isLoading: true,
			error: null
		});
		try {
			set({
				entries: (await listAuditLogs(300)).map(toFrontendAuditEntry),
				isLoading: false
			});
		} catch (err) {
			set({
				isLoading: false,
				error: err instanceof Error ? err.message : "Failed to load audit log"
			});
		}
	},
	log: (a) => set((s) => ({ entries: [{
		id: `local_${Date.now()}`,
		actor: a.actor ?? "Clinic Manager",
		action: a.action,
		entity: a.entity,
		entityId: a.entityId,
		entityName: a.entityName,
		timestamp: (/* @__PURE__ */ new Date()).toISOString(),
		meta: a.meta
	}, ...s.entries].slice(0, 500) })),
	clear: () => set({ entries: [] })
}));
//#endregion
export { useAuditStore as t };
