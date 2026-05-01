const BASE = '/api/distritos';

async function parseBody(res) {
  const text = await res.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
}

async function handleResponse(res) {
  const body = await parseBody(res);
  if (!res.ok) {
    const msg =
      body.message ||
      body.error ||
      (typeof body === 'string' ? body : null) ||
      `Error ${res.status}`;
    throw new Error(msg);
  }
  return body;
}

/**
 * @param {{ page?: number, limit?: number, search?: string }} opts
 */
export async function getAll({ page = 1, limit = 10, search = '' } = {}) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });
  if (search != null && String(search).trim() !== '') {
    params.set('search', String(search).trim());
  }
  const res = await fetch(`${BASE}?${params.toString()}`);
  return handleResponse(res);
}

export async function getById(id) {
  const res = await fetch(`${BASE}/${encodeURIComponent(id)}`);
  return handleResponse(res);
}

export async function create(data) {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function update(id, data) {
  const res = await fetch(`${BASE}/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function remove(id) {
  const res = await fetch(`${BASE}/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
  return handleResponse(res);
}
