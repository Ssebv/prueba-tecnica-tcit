import { configureStore } from '@reduxjs/toolkit';
import postsReducer from './postsSlice.js';

export function createStore() {
  return configureStore({
    reducer: { posts: postsReducer },
  });
}

export const store = createStore();
