globalThis.__nitro_main__ = import.meta.url;
import { a as toEventHandler, c as serve, i as defineLazyEventHandler, n as HTTPError, r as defineHandler, s as NodeResponse, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region ../node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/assets/alert-dialog-D6O9bzRD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f00-FkFdozTUfQAGlF+qfTPoykvcrVc\"",
		"mtime": "2026-07-21T04:13:46.836Z",
		"size": 3840,
		"path": "../public/assets/alert-dialog-D6O9bzRD.js"
	},
	"/assets/arrow-left-Cet00pj-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-0yZmtr/HJ5re4G2sx4O25yMYQbI\"",
		"mtime": "2026-07-21T04:13:46.838Z",
		"size": 153,
		"path": "../public/assets/arrow-left-Cet00pj-.js"
	},
	"/assets/AppShell-BZwpMHNd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f7cf-8NpdKd5QRKCUcpqUdEx7wn0O324\"",
		"mtime": "2026-07-21T04:13:46.796Z",
		"size": 128975,
		"path": "../public/assets/AppShell-BZwpMHNd.js"
	},
	"/assets/audit-UUt80k9q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a2-jy+GvhKkmj9nPq8rqgLBQe+bS+g\"",
		"mtime": "2026-07-21T04:13:46.840Z",
		"size": 930,
		"path": "../public/assets/audit-UUt80k9q.js"
	},
	"/assets/client-C01c1Q_U.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b52-CE60L6yDm5+oYuzyK8ElOA2lyHs\"",
		"mtime": "2026-07-21T04:13:46.842Z",
		"size": 11090,
		"path": "../public/assets/client-C01c1Q_U.js"
	},
	"/assets/Charts-DeT_RBoy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"690bf-wZrYPWAbKCs4wfLSfMAXBN5gSao\"",
		"mtime": "2026-07-21T04:13:46.800Z",
		"size": 430271,
		"path": "../public/assets/Charts-DeT_RBoy.js"
	},
	"/assets/dialog-CUm3wKIK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"838-RJ4DspT/UQhelvTi0YYqzQ99RYE\"",
		"mtime": "2026-07-21T04:13:46.844Z",
		"size": 2104,
		"path": "../public/assets/dialog-CUm3wKIK.js"
	},
	"/assets/dist-3N4P2C5H.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8492-jQNnQqYXA8uHXLb5LLC3ZyGgtNM\"",
		"mtime": "2026-07-21T04:13:46.848Z",
		"size": 33938,
		"path": "../public/assets/dist-3N4P2C5H.js"
	},
	"/assets/dist-2A9fB3Yb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8cb1-Gn7CBTBKfWbXwJqE1XicqNjL23c\"",
		"mtime": "2026-07-21T04:13:46.846Z",
		"size": 36017,
		"path": "../public/assets/dist-2A9fB3Yb.js"
	},
	"/assets/EmptyState-CJpZT_8c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5d8-2v7sAYyzmm635h0rIhv278+7Bmw\"",
		"mtime": "2026-07-21T04:13:46.802Z",
		"size": 1496,
		"path": "../public/assets/EmptyState-CJpZT_8c.js"
	},
	"/assets/ExpiryCountdown-BnK6HMwV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"513-KZP2lu1rxCKEF8tWPd7vCtj/Tqo\"",
		"mtime": "2026-07-21T04:13:46.804Z",
		"size": 1299,
		"path": "../public/assets/ExpiryCountdown-BnK6HMwV.js"
	},
	"/assets/ExportMenu-UFxKoDRC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"175e-4Ju81m0t5LfPj23wh/3Bri9XyzE\"",
		"mtime": "2026-07-21T04:13:46.806Z",
		"size": 5982,
		"path": "../public/assets/ExportMenu-UFxKoDRC.js"
	},
	"/assets/ImageUploader-D1gJtUVY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6cf-cdPzo+6ak6T2n2d1ea+BW03Mm78\"",
		"mtime": "2026-07-21T04:13:46.810Z",
		"size": 1743,
		"path": "../public/assets/ImageUploader-D1gJtUVY.js"
	},
	"/assets/index-DYCI_QRv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"419a9-z1EHPyxK4DDlB/1Llyr23At5O8k\"",
		"mtime": "2026-07-21T04:13:46.796Z",
		"size": 268713,
		"path": "../public/assets/index-DYCI_QRv.js"
	},
	"/assets/label-Dks-NTb_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"287-4he0/sdQ2LZ9ZnPzSOHGr43n11g\"",
		"mtime": "2026-07-21T04:13:46.848Z",
		"size": 647,
		"path": "../public/assets/label-Dks-NTb_.js"
	},
	"/assets/Match-CpKfLugj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bdfa-/BnIKlGWt7mxrvjP8T23Cq222+A\"",
		"mtime": "2026-07-21T04:13:46.812Z",
		"size": 48634,
		"path": "../public/assets/Match-CpKfLugj.js"
	},
	"/assets/login-DwM4g4Of.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b56-bsIBHXp9wGsBOUn1iupUvqU2jvg\"",
		"mtime": "2026-07-21T04:13:46.850Z",
		"size": 2902,
		"path": "../public/assets/login-DwM4g4Of.js"
	},
	"/assets/MedicineForm-Cami7VCM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"178d-yhf4/nBuOyCcDAm7xxPKul4pI8s\"",
		"mtime": "2026-07-21T04:13:46.814Z",
		"size": 6029,
		"path": "../public/assets/MedicineForm-Cami7VCM.js"
	},
	"/assets/medicines-B5re8k6n.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c9e-x65b6c3ipOg6N4GgFfXFo7lu2dI\"",
		"mtime": "2026-07-21T04:13:46.852Z",
		"size": 7326,
		"path": "../public/assets/medicines-B5re8k6n.js"
	},
	"/assets/plus-Brjuijo-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-UtGVui8yntGdOG/6AhD48R5fjak\"",
		"mtime": "2026-07-21T04:13:46.854Z",
		"size": 141,
		"path": "../public/assets/plus-Brjuijo-.js"
	},
	"/assets/redirect-1Dss4sOM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"216-AhfiXwQqYdLrM+uQAOtPHfIddmI\"",
		"mtime": "2026-07-21T04:13:46.856Z",
		"size": 534,
		"path": "../public/assets/redirect-1Dss4sOM.js"
	},
	"/assets/routes-C5JYloyh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ca-QDYlEITQ7Ax2CRIjq1lEJvebzAQ\"",
		"mtime": "2026-07-21T04:13:46.857Z",
		"size": 202,
		"path": "../public/assets/routes-C5JYloyh.js"
	},
	"/assets/schemas-BOcgjSwt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"170e5-vaRBdcN9HHHuk4KA+xX4gOsiiyI\"",
		"mtime": "2026-07-21T04:13:46.859Z",
		"size": 94437,
		"path": "../public/assets/schemas-BOcgjSwt.js"
	},
	"/assets/select-ByT-g-xD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"55ef-gZovymPbCz5A5SXN/oCFLqCM/6A\"",
		"mtime": "2026-07-21T04:13:46.862Z",
		"size": 21999,
		"path": "../public/assets/select-ByT-g-xD.js"
	},
	"/assets/settings-TTopoeHh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d8d-hxN8RtBz5Wp1febMpiv1OECXFBk\"",
		"mtime": "2026-07-21T04:13:46.864Z",
		"size": 19853,
		"path": "../public/assets/settings-TTopoeHh.js"
	},
	"/assets/StatusBadge-CsRUKtoR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c9-aMztHJTPAOfmUX1sXV39AP7wUE8\"",
		"mtime": "2026-07-21T04:13:46.816Z",
		"size": 969,
		"path": "../public/assets/StatusBadge-CsRUKtoR.js"
	},
	"/assets/table-C0zlYHE2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"666-CRZDJBTzx8wFMZYI1OuE3KKy/Rc\"",
		"mtime": "2026-07-21T04:13:46.868Z",
		"size": 1638,
		"path": "../public/assets/table-C0zlYHE2.js"
	},
	"/assets/suppliers-Ghryk0Yv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"664-Li1B8a1wE7mF5GRR+MCmfq2GyKE\"",
		"mtime": "2026-07-21T04:13:46.866Z",
		"size": 1636,
		"path": "../public/assets/suppliers-Ghryk0Yv.js"
	},
	"/assets/styles-0N-dNj7Z.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"14106-zbkdU6TdblkYwSl0ddvcw0cAySc\"",
		"mtime": "2026-07-21T04:13:46.872Z",
		"size": 82182,
		"path": "../public/assets/styles-0N-dNj7Z.css"
	},
	"/assets/textarea-D1XPJCDs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"201-JDaBQDCKqGdDHVZRhKGS8sL/WtA\"",
		"mtime": "2026-07-21T04:13:46.870Z",
		"size": 513,
		"path": "../public/assets/textarea-D1XPJCDs.js"
	},
	"/assets/use-theme-DgvVYvtK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1531-ScQ633pTzE6xrIjw9sDrOQ37ewI\"",
		"mtime": "2026-07-21T04:13:46.870Z",
		"size": 5425,
		"path": "../public/assets/use-theme-DgvVYvtK.js"
	},
	"/assets/_app-BQ9Iik3A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"221-kzcyMTsUoGm34WA0XQOc5V5WAAY\"",
		"mtime": "2026-07-21T04:13:46.818Z",
		"size": 545,
		"path": "../public/assets/_app-BQ9Iik3A.js"
	},
	"/assets/_app.categories-CkP0nfXm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fda-ItZc+wskv8T1Tu33b/nS0RP8jQM\"",
		"mtime": "2026-07-21T04:13:46.818Z",
		"size": 4058,
		"path": "../public/assets/_app.categories-CkP0nfXm.js"
	},
	"/assets/_app.medicines.new-AYdvwZTa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4af-VbX226CnQPSYJ6uGf1YldWnQ3ps\"",
		"mtime": "2026-07-21T04:13:46.828Z",
		"size": 1199,
		"path": "../public/assets/_app.medicines.new-AYdvwZTa.js"
	},
	"/assets/_app.dashboard-TEN_0GFC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ebd-qnd7QU6JnKNO6Ii+COqTSvv9ZEk\"",
		"mtime": "2026-07-21T04:13:46.820Z",
		"size": 3773,
		"path": "../public/assets/_app.dashboard-TEN_0GFC.js"
	},
	"/assets/_app.medicines.index-axTHXXo2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ead0-PIhbWqme3FbmdlV8FNvYLmPOjj4\"",
		"mtime": "2026-07-21T04:13:46.826Z",
		"size": 60112,
		"path": "../public/assets/_app.medicines.index-axTHXXo2.js"
	},
	"/assets/_app.medicines._id.edit-CjJvEYF9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"500-JD5fWtOBfUh/I7WQb2eCkxpdbbM\"",
		"mtime": "2026-07-21T04:13:46.822Z",
		"size": 1280,
		"path": "../public/assets/_app.medicines._id.edit-CjJvEYF9.js"
	},
	"/assets/_app.medicines._id.index-BPEtP3_c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2609-YFPB5W+6YkfraZU3EXLbj3rA+CY\"",
		"mtime": "2026-07-21T04:13:46.824Z",
		"size": 9737,
		"path": "../public/assets/_app.medicines._id.index-BPEtP3_c.js"
	},
	"/assets/_app.reports-BvncKCOd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12fb-lgMSr50QGTeTSy7OV7GgHCx1dLU\"",
		"mtime": "2026-07-21T04:13:46.830Z",
		"size": 4859,
		"path": "../public/assets/_app.reports-BvncKCOd.js"
	},
	"/assets/_app.settings-rM9XHyFo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dca-CXNgYUsb5rmfJ51D/RheDNOKJx8\"",
		"mtime": "2026-07-21T04:13:46.832Z",
		"size": 3530,
		"path": "../public/assets/_app.settings-rM9XHyFo.js"
	},
	"/assets/_app.suppliers-dhBTB53J.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12a5-CFmknvtFApsyZrxKXM+88HwwkS8\"",
		"mtime": "2026-07-21T04:13:46.834Z",
		"size": 4773,
		"path": "../public/assets/_app.suppliers-dhBTB53J.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
//#endregion
//#region ../node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_6mXE9K = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_6mXE9K
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
//#endregion
//#region ../node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region ../node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region ../node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
//#endregion
//#region #nitro/virtual/tracing
var tracingSrvxPlugins = [];
//#endregion
//#region ../node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
//#endregion
export { node_server_default as default };
