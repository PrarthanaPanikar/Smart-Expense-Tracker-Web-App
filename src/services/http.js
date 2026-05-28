const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

export async function api(path, { token, method = "GET", body, headers } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(headers || {})
    },
    body: body ? JSON.stringify(body) : undefined
  });

  if (res.status === 204) return null;
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = json?.error || "request_failed";
    const err = new Error(msg);
    err.status = res.status;
    err.payload = json;
    throw err;
  }
  return json;
}

export async function uploadFile(path, fileFieldName, file, extraFields = {}, { token } = {}) {
  const fd = new FormData();
  fd.append(fileFieldName, file);
  Object.entries(extraFields).forEach(([k, v]) => fd.append(k, v));

  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: fd
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = json?.error || "request_failed";
    const err = new Error(msg);
    err.status = res.status;
    err.payload = json;
    throw err;
  }
  return json;
}

