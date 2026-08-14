import { i as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { t as useSettingsStore } from "./_ssr/settings-CdzSJ7kS.mjs";
import { n as useMedicineStore, t as useCategoryStore } from "./_ssr/medicines-CiQi8zLD.mjs";
import { t as useAuditStore } from "./_ssr/audit-BX30pKCh.mjs";
import { t as useSupplierStore } from "./_ssr/suppliers-3lBzYLKj.mjs";
import { f as Outlet } from "./_libs/@tanstack/react-router+[...].mjs";
import { I as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app-BCkeGLqE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AppLayout() {
	const loadedRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (loadedRef.current) return;
		loadedRef.current = true;
		useCategoryStore.getState().fetchAll();
		useSupplierStore.getState().fetchAll();
		useSettingsStore.getState().fetchAll();
		useAuditStore.getState().fetchAll();
		useMedicineStore.getState().fetchAll();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {});
}
//#endregion
export { AppLayout as component };
