import { afterEach, describe, expect, it, vi } from 'vitest';
import { createStore } from './store.js';
import { createPost, deletePost, fetchPosts, selectFilteredPosts, setFilter } from './postsSlice.js';

function mockFetch(responses) {
  const fetchMock = vi.fn(async () => {
    const { status = 200, body } = responses.shift();
    return { ok: status < 400, status, json: async () => body };
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

afterEach(() => vi.unstubAllGlobals());

const POSTS = [
  { id: 1, name: 'POST 1', description: 'Hola' },
  { id: 2, name: 'Otro', description: 'Chao' },
];

describe('posts', () => {
  it('pide la lista una sola vez aunque se despache dos veces', async () => {
    const fetchMock = mockFetch([{ body: POSTS }]);
    const store = createStore();
    await Promise.all([store.dispatch(fetchPosts()), store.dispatch(fetchPosts())]);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(store.getState().posts.items).toEqual(POSTS);
  });

  it('agrega el post creado a la lista', async () => {
    mockFetch([{ status: 201, body: { id: 3, name: 'Nuevo', description: 'x' } }]);
    const store = createStore();
    await store.dispatch(createPost({ name: 'Nuevo', description: 'x' }));
    expect(store.getState().posts.items).toHaveLength(1);
  });

  it('muestra el error de validación de la API', async () => {
    mockFetch([{ status: 400, body: { errors: ['El nombre es obligatorio'] } }]);
    const store = createStore();
    await store.dispatch(createPost({ name: '', description: 'x' }));
    expect(store.getState().posts.error).toBe('El nombre es obligatorio');
  });

  it('quita de la lista el post eliminado', async () => {
    mockFetch([{ body: POSTS }, { body: POSTS[0] }]);
    const store = createStore();
    await store.dispatch(fetchPosts());
    await store.dispatch(deletePost(1));
    expect(store.getState().posts.items).toEqual([POSTS[1]]);
  });

  it('filtra por nombre localmente sin llamar a la API', async () => {
    const fetchMock = mockFetch([{ body: POSTS }]);
    const store = createStore();
    await store.dispatch(fetchPosts());
    store.dispatch(setFilter('post'));
    expect(selectFilteredPosts(store.getState())).toEqual([POSTS[0]]);
    store.dispatch(setFilter(''));
    expect(selectFilteredPosts(store.getState())).toEqual(POSTS);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
