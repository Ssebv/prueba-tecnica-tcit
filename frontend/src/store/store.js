import { configureStore } from '@reduxjs/toolkit';
import healthReducer from './healthSlice.js';

export const store = configureStore({
  reducer: { health: healthReducer },
});
