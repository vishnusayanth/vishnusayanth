
function normalizeUrl(url) {
  if (!url) {
    return url;
  }

  try {
    const parsed = new URL(url);

    if (parsed.hostname.endsWith(".svc.cluster.local")) {
      parsed.protocol = "http:";

      if (parsed.port === "443") {
        parsed.port = "";
      }

      return parsed.toString().replace(/\/$/, "");
    }

    return url;
  } catch {
    return url;
  }
}

function normalizeServerUrl(url) {
  const normalizedUrl = normalizeUrl(url);

  if (!normalizedUrl) {
    return normalizedUrl;
  }

  if (normalizedUrl.includes(".svc.cluster.local")) {
    return normalizedUrl.replace(/^https:\/\//, "http://");
  }

  return normalizedUrl;
}
const DEFAULT_LOCAL_API_BASE_URL = "http://localhost:8000/hobby";

const publicApiBaseUrl = normalizeUrl(
  process.env.NEXT_PUBLIC_API_BASE_URL || "/api/backend"
).replace(/\/$/, "");

/** Absolute URL for server-side fetches (Node fetch cannot parse relative URLs). */
export function getServerApiBaseUrl() {
  const explicitUrl = process.env["API_BASE_URL"];
  if (explicitUrl && /^https?:\/\//.test(explicitUrl)) {
    return normalizeServerUrl(explicitUrl).replace(/\/$/, "");
  }

  const publicUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
  const envServerUrl = publicUrl && /^https?:\/\//.test(publicUrl) ? publicUrl : null;
  return normalizeServerUrl(envServerUrl || DEFAULT_LOCAL_API_BASE_URL).replace(
    /\/$/,
    ""
  );
}

/** Shared app-wide config (safe to import from client or server components). */
export const appConfig = {
  apiBaseUrl: publicApiBaseUrl,
  staticUrl: (
    process.env.NEXT_PUBLIC_STATIC_URL ||
    "https://storage.googleapis.com/elvesonthecloud-static-bucket"
  ).replace(/\/$/, ""),
};

/** Build a full URL for a static asset path, e.g. staticAsset("/static/img/me/dp.png") */
export function staticAsset(path) {
  return `${appConfig.staticUrl}${path}`;
}

async function handleResponse(res) {
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const message =
      (data && (data.error || data.detail)) || `Request failed (${res.status})`;
    throw new Error(typeof message === "string" ? message : "Request failed");
  }
  return data;
}

/** Client-side: calls go through the configured API base URL (default /api/backend proxy). */
export const api = {
  async get(path, params) {
    const query = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params).filter(([, v]) => v != null && v !== "")
        ).toString()
      : "";
    const res = await fetch(`${appConfig.apiBaseUrl}${path}${query}`, { cache: "no-store" });
    return handleResponse(res);
  },
  async post(path, body) {
    const res = await fetch(`${appConfig.apiBaseUrl}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return handleResponse(res);
  },
};

/** Server-side: direct call to the FastAPI service. Returns null on failure. */
export async function serverGet(path) {
  try {
    const res = await fetch(`${getServerApiBaseUrl()}${path}`, { cache: "no-store" });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}
