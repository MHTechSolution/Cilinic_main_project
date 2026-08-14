import { a as onUnauthorized, i as clearToken, n as ApiError, o as setToken, r as api } from "./client-y2i0EykH.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-eCoSoWqp.js
function login(email, password) {
	return api.post("/auth/login", {
		email,
		password
	});
}
function logout() {
	return api.post("/auth/logout");
}
var DEMO_CREDENTIALS = {
	email: "manager@clinic.test",
	password: "ChangeMe@123"
};
var useAuthStore = create()(persist((set) => ({
	authenticated: false,
	name: "",
	email: "",
	login: async (email, password) => {
		try {
			const { token, user } = await login(email, password);
			setToken(token);
			set({
				authenticated: true,
				name: user.name,
				email: user.email
			});
			return { ok: true };
		} catch (err) {
			return {
				ok: false,
				error: err instanceof ApiError ? err.message : "Could not reach the server. Is it running?"
			};
		}
	},
	logout: () => {
		logout().catch(() => {});
		clearToken();
		set({
			authenticated: false,
			name: "",
			email: ""
		});
	}
}), { name: "cmms-auth" }));
onUnauthorized(() => {
	useAuthStore.setState({
		authenticated: false,
		name: "",
		email: ""
	});
});
//#endregion
export { useAuthStore as n, DEMO_CREDENTIALS as t };
