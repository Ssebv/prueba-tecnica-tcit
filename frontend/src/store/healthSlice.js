import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const fetchHealth = createAsyncThunk('health/fetch', async () => {
  const res = await fetch('/api/health');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
});

const initialState = { status: 'idle', message: '', database: '' };

const healthSlice = createSlice({
  name: 'health',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHealth.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchHealth.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.message = action.payload.message;
        state.database = action.payload.database;
      })
      .addCase(fetchHealth.rejected, (state) => {
        state.status = 'failed';
      });
  },
});

export default healthSlice.reducer;
