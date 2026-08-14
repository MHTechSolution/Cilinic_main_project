import { _ as Navigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { I as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as useAuthStore } from "./auth-eCoSoWqp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Ci90eFXg.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to: useAuthStore((state) => state.authenticated) ? "/dashboard" : "/login" });
}
//#endregion
export { Home as component };
