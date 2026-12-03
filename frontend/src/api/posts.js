const BASE_URL = '/api/posts';

async function request(url, options) {
  const res = await fetch(url, options);
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.errors?.join('. ') ?? `Error ${res.status}`);
  }
  return data;
}

export const postsApi = {
  getAll: () => request(BASE_URL),
  create: (post) =>
    request(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(post),
    }),
  remove: (id) => request(`${BASE_URL}/${id}`, { method: 'DELETE' }),
};
