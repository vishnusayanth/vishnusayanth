export const appConfig = {
  apiBaseUrl: "/api/backend",
  externalApiBaseUrl: "/api/external",
  staticUrl: "https://storage.googleapis.com/elvesonthecloud-static-bucket",
};

export function staticAsset(path) {
  return `${appConfig.staticUrl}${path}`;
}

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function safeHref(url) {
  if (!url) return "#";
  try {
    const parsed = new URL(url, window.location.origin);
    if (parsed.protocol === "http:" || parsed.protocol === "https:" || parsed.protocol === "mailto:") {
      return parsed.href;
    }
  } catch {
    return "#";
  }
  return "#";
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

/** All backend API calls go through the same-origin Nginx /api/backend proxy. */
export const api = {
  async get(path, params) {
    const query = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params).filter(([, v]) => v != null && v !== "")
        ).toString()
      : "";
    const res = await fetch(`${appConfig.apiBaseUrl}${path}${query}`, {
      cache: "no-store",
    });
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

/** All third-party widget API calls go through the same-origin Nginx /api/external proxy. */
export const externalApi = {
  async get(path) {
    const res = await fetch(`${appConfig.externalApiBaseUrl}${path}`, {
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return res.json();
  },
};
