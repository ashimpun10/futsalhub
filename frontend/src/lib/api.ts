export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export class ApiError extends Error {
  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
  status: number;
}

let refreshPromise: Promise<void> | null = null;

async function getApiError(response: Response): Promise<ApiError> {
  const text = await response.text();

  if (text) {
    try {
      const body: unknown = JSON.parse(text);
      if (typeof body === "object" && body !== null) {
        if ("message" in body && typeof body.message === "string") {
          return new ApiError(response.status, body.message);
        }
        if ("error" in body && typeof body.error === "string") {
          return new ApiError(response.status, body.error);
        }
      }
    } catch {
      return new ApiError(response.status, text);
    }

    return new ApiError(response.status, text);
  }

  return new ApiError(
    response.status,
    response.statusText || `Request failed with status ${response.status}`,
  );
}

function refreshOnce(): Promise<void> {
  if (!refreshPromise) {
    const headers = new Headers({ Accept: "application/json" });
    headers.set("Content-Type", "application/json");

    refreshPromise = fetch(`${API_URL}/refresh-token`, {
      method: "POST",
      credentials: "include",
      headers,
    })
      .then(async (response) => {
        if (!response.ok) {
          throw await getApiError(response);
        }
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

export async function api<T>(
  path: string,
  options: RequestInit = {},
  canRetry = true,
): Promise<T> {
  const headers = new Headers(options.headers);
  if (!headers.has("Accept")) headers.set("Accept", "application/json");
  // Let the browser set the multipart boundary for FormData bodies.
  if (!headers.has("Content-Type") && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    credentials: "include",
    headers,
  });

  const pathname = new URL(path, API_URL).pathname.replace(/\/+$/, "");
  const shouldSkipRefresh =
    pathname === "/login" || pathname === "/refresh-token";

  if (response.status === 401 && canRetry && !shouldSkipRefresh) {
    try {
      await refreshOnce();
    } catch {
      throw await getApiError(response);
    }

    return api<T>(path, options, false);
  }

  if (!response.ok) {
    throw await getApiError(response);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}
