import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as useSettingsStore } from "./settings-CdzSJ7kS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/use-theme-CaUrKXQz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
function apply(theme) {
	if (typeof document === "undefined") return;
	const root = document.documentElement;
	const isDark = theme === "dark" || theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches;
	root.classList.toggle("dark", isDark);
}
function useTheme() {
	const theme = useSettingsStore((s) => s.theme);
	const update = useSettingsStore((s) => s.update);
	(0, import_react.useEffect)(() => {
		apply(theme);
		if (theme !== "system") return;
		const mq = window.matchMedia("(prefers-color-scheme: dark)");
		const handler = () => apply("system");
		mq.addEventListener("change", handler);
		return () => mq.removeEventListener("change", handler);
	}, [theme]);
	return {
		theme,
		setTheme: (t) => update({ theme: t })
	};
}
function useHydrated() {
	const [h, setH] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setH(true), []);
	return h;
}
//#endregion
export { useTheme as n, useHydrated as t };
