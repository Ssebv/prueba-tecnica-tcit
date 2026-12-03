import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { postsApi } from '../api/posts.js';

export const fetchPosts = createAsyncThunk('posts/fetchAll', () => postsApi.getAll(), {
  // La lista completa se pide una sola vez por carga de la vista.
  condition: (_, { getState }) => getState().posts.status === 'idle',
});

export const createPost = createAsyncThunk('posts/create', (post) => postsApi.create(post));

export const deletePost = createAsyncThunk('posts/delete', (id) => postsApi.remove(id));

const initialState = {
  items: [],
  status: 'idle',
  error: null,
  filter: '',
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setFilter(state, action) {
      state.filter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.items.push(action.payload);
        state.error = null;
      })
      .addCase(createPost.rejected, (state, action) => {
        state.error = action.error.message;
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.items = state.items.filter((post) => post.id !== action.payload.id);
        state.error = null;
      })
      .addCase(deletePost.rejected, (state, action) => {
        state.error = action.error.message;
      });
  },
});

export const { setFilter } = postsSlice.actions;

export const selectFilteredPosts = (state) => {
  const filter = state.posts.filter.trim().toLowerCase();
  if (!filter) return state.posts.items;
  return state.posts.items.filter((post) => post.name.toLowerCase().includes(filter));
};

export default postsSlice.reducer;
