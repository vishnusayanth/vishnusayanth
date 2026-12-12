/**
 * Catch-all proxy: forwards /api/backend/* requests to the FastAPI service.
 * Configure the upstream with the API_BASE_URL env var (default http://localhost:8000/hobby).
 */

import { getServerApiBaseUrl } from "@/lib/api";

async function proxy(request, context) {
  const { path } = await context.params;
  const sourceUrl = new URL(request.url);
  const targetUrl = `${getServerApiBaseUrl()}/${path.join("/")}${sourceUrl.search}`;

  const headers = new Headers(request.headers);
  headers.delete("host");

  const response = await fetch(targetUrl, {
    method: request.method,
    headers,
    body: ["GET", "HEAD"].includes(request.method)
      ? undefined
      : await request.text(),
    cache: "no-store",
  });

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: { "Content-Type": response.headers.get("Content-Type") || "application/json" },
  });
}

export const GET = proxy;
export const POST = proxy;
