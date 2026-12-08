import type { ApiResult } from "@/lib/types";

type QueryValue = string | number | boolean | undefined | null;

export function getApiUrl(): string {
  const value = process.env.API_URL?.trim();
  if (!value) {
    throw new Error(
      "API_URL is not set. Add it to .env.local (e.g. https://greystones-api-staging.fly.dev).",
    );
  }
  return value.replace(/\/$/, "").replace(/\/v1$/, "");
}

function buildUrl(
  path: string,
  query?: Record<string, QueryValue>,
): string {
  const url = new URL(path.replace(/^\//, ""), `${getApiUrl()}/`);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null || value === "") continue;
      url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
}

async function parseJson(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

function unwrapData<T>(body: unknown): T {
  if (body && typeof body === "object" && "data" in body) {
    return (body as { data: T }).data;
  }
  return body as T;
}

export async function apiRequest<T>(
  path: string,
  options: {
    method?: string;
    token?: string | null;
    query?: Record<string, QueryValue>;
    body?: unknown;
    raw?: boolean;
  } = {},
): Promise<ApiResult<T>> {
  const headers: Record<string, string> = {
    Accept: "application/json",
  };
  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }
  if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  try {
    const response = await fetch(buildUrl(path, options.query), {
      method: options.method ?? (options.body !== undefined ? "POST" : "GET"),
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      cache: "no-store",
    });

    if (response.status === 204) {
      return { ok: true, data: undefined as T, status: 204 };
    }

    const body = await parseJson(response);
    if (!response.ok) {
      return { ok: false, status: response.status, body };
    }

    if (options.raw) {
      return { ok: true, data: body as T, status: response.status };
    }

    return { ok: true, data: unwrapData<T>(body), status: response.status };
  } catch {
    return { ok: false, status: 0, body: null };
  }
}

export function messageFromBody(body: unknown): string | null {
  if (!body || typeof body !== "object") {
    return typeof body === "string" && body ? body : null;
  }
  const record = body as Record<string, unknown>;
  if (typeof record.detail === "string" && record.detail) return record.detail;
  if (Array.isArray(record.detail)) {
    const messages = record.detail
      .map((item) => {
        if (item && typeof item === "object" && "msg" in item) {
          return String((item as { msg: unknown }).msg);
        }
        return typeof item === "string" ? item : "";
      })
      .filter(Boolean);
    if (messages.length) return messages.join(" ");
  }
  if (typeof record.message === "string" && record.message) return record.message;
  return null;
}

export function formatApiError(result: Extract<ApiResult<unknown>, { ok: false }>): string {
  const fromBody = messageFromBody(result.body);
  if (fromBody) return fromBody;
  if (result.status === 0) return "Could not reach the API. Check API_URL and try again.";
  if (result.status === 401) return "Your session expired. Sign in again.";
  if (result.status === 403) return "You do not have permission for that action.";
  if (result.status === 404) return "That record was not found.";
  if (result.status === 409) return "That change conflicts with existing data.";
  return "Something went wrong. Try again shortly.";
}
