export async function accountRequest<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  const response = await fetch("/api/v1" + path, {
    method, cache: "no-store",
    ...(body === undefined ? {} : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
  });
  if (response.ok && method !== "GET") window.dispatchEvent(new Event("fairy-account-change"));
  if (response.status === 204) return undefined as T;
  // A proxy or crash page can answer with HTML; fall back to the generic message instead of a JSON parse error.
  const payload = await response.json().catch(() => null);
  if (!response.ok || !payload) throw new Error(payload?.error?.message ?? "We couldn't update your account.");
  return payload.data as T;
}

