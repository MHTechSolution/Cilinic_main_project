import { API_BASE_URL } from "./config";
import { clearToken, getToken } from "./token";

export class ApiError extends Error {
  status: number;
  errors?: unknown;

  constructor(message: string, status: number, errors?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

type UnauthorizedListener = () => void;
const unauthorizedListeners: UnauthorizedListener[] = [];

/** Lets the auth store react when any request comes back 401, without
 * client.ts needing to import the store directly (would be circular). */
export function onUnauthorized(listener: UnauthorizedListener): void {
  unauthorizedListeners.push(listener);
}

interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  isFormData?: boolean;
  signal?: AbortSignal;
}

function safeParseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

async function request<T>(path: string, opts: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, isFormData, signal } = opts;

  const headers: Record<string, string> = {};
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let requestBody: BodyInit | undefined;
  if (body !== undefined) {
    if (isFormData) {
      requestBody = body as FormData; // browser sets multipart Content-Type + boundary
    } else {
      headers["Content-Type"] = "application/json";
      requestBody = JSON.stringify(body);
    }
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, { method, headers, body: requestBody, signal });
  } catch {
    throw new ApiError(
      "Can't reach the backend. Make sure the Clinic Inventory server is running on localhost.",
      0,
    );
  }

  const text = await response.text();
  const json = text ? (safeParseJson(text) as { success?: boolean; message?: string; data?: T; errors?: unknown } | null) : null;

  if (!response.ok || !json?.success) {
    if (response.status === 401) {
      clearToken();
      unauthorizedListeners.forEach((listener) => listener());
    }
    const message = json?.message || response.statusText || "Something went wrong";
    throw new ApiError(message, response.status, json?.errors);
  }

  return json.data as T;
}

export const api = {
  get: <T>(path: string, signal?: AbortSignal) => request<T>(path, { method: "GET", signal }),
  post: <T>(path: string, body?: unknown) => request<T>(path, { method: "POST", body }),
  put: <T>(path: string, body?: unknown) => request<T>(path, { method: "PUT", body }),
  patch: <T>(path: string, body?: unknown) => request<T>(path, { method: "PATCH", body }),
  delete: <T>(path: string) => request<T>(path, { method: "DELETE" }),
  upload: <T>(path: string, formData: FormData) => request<T>(path, { method: "POST", body: formData, isFormData: true }),
};
