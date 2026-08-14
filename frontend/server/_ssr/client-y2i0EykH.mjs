//#region node_modules/.nitro/vite/services/ssr/assets/client-y2i0EykH.js
var API_BASE_URL = "http://localhost:4000/api".trim().replace(/\/+$/, "");
var API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");
var TOKEN_KEY = "cmms-auth-token";
function getToken() {
	try {
		return localStorage.getItem(TOKEN_KEY);
	} catch {
		return null;
	}
}
function setToken(token) {
	try {
		localStorage.setItem(TOKEN_KEY, token);
	} catch {}
}
function clearToken() {
	try {
		localStorage.removeItem(TOKEN_KEY);
	} catch {}
}
var ApiError = class extends Error {
	status;
	errors;
	constructor(message, status, errors) {
		super(message);
		this.name = "ApiError";
		this.status = status;
		this.errors = errors;
	}
};
var unauthorizedListeners = [];
/** Lets the auth store react when any request comes back 401, without
* client.ts needing to import the store directly (would be circular). */
function onUnauthorized(listener) {
	unauthorizedListeners.push(listener);
}
function safeParseJson(text) {
	try {
		return JSON.parse(text);
	} catch {
		return null;
	}
}
async function request(path, opts = {}) {
	const { method = "GET", body, isFormData, signal } = opts;
	const headers = {};
	const token = getToken();
	if (token) headers.Authorization = `Bearer ${token}`;
	let requestBody;
	if (body !== void 0) if (isFormData) requestBody = body;
	else {
		headers["Content-Type"] = "application/json";
		requestBody = JSON.stringify(body);
	}
	let response;
	try {
		response = await fetch(`${API_BASE_URL}${path}`, {
			method,
			headers,
			body: requestBody,
			signal
		});
	} catch {
		throw new ApiError("Can't reach the backend. Make sure the Clinic Inventory server is running on localhost.", 0);
	}
	const text = await response.text();
	const json = text ? safeParseJson(text) : null;
	if (!response.ok || !json?.success) {
		if (response.status === 401) {
			clearToken();
			unauthorizedListeners.forEach((listener) => listener());
		}
		throw new ApiError(json?.message || response.statusText || "Something went wrong", response.status, json?.errors);
	}
	return json.data;
}
var api = {
	get: (path, signal) => request(path, {
		method: "GET",
		signal
	}),
	post: (path, body) => request(path, {
		method: "POST",
		body
	}),
	put: (path, body) => request(path, {
		method: "PUT",
		body
	}),
	patch: (path, body) => request(path, {
		method: "PATCH",
		body
	}),
	delete: (path) => request(path, { method: "DELETE" }),
	upload: (path, formData) => request(path, {
		method: "POST",
		body: formData,
		isFormData: true
	})
};
//#endregion
export { onUnauthorized as a, clearToken as i, ApiError as n, setToken as o, api as r, API_ORIGIN as t };
