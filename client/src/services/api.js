const API_BASE_URL = import.meta.env.VITE_API_URL || "";

export function buildApiUrl(path) {
  return `${API_BASE_URL}${path}`;
}

async function request(path, options = {}) {
  const response = await fetch(buildApiUrl(path), {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const hasJsonBody = response.headers.get("content-type")?.includes("application/json");
  const body = hasJsonBody ? await response.json() : null;

  if (!response.ok) {
    const message = body?.details?.[0] || body?.error || "Something went wrong";
    throw new Error(message);
  }

  return body;
}

export async function getMenu() {
  return request("/api/menu");
}

export async function createOrder(payload) {
  return request("/api/orders", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
