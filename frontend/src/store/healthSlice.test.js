import { describe, expect, it } from 'vitest';
import reducer, { fetchHealth } from './healthSlice.js';

describe('healthSlice', () => {
  it('guarda el mensaje cuando la API responde', () => {
    const state = reducer(undefined, {
      type: fetchHealth.fulfilled.type,
      payload: { message: 'Hola mundo', database: 'ok' },
    });
    expect(state).toEqual({ status: 'succeeded', message: 'Hola mundo', database: 'ok' });
  });

  it('marca el error cuando la API falla', () => {
    const state = reducer(undefined, { type: fetchHealth.rejected.type });
    expect(state.status).toBe('failed');
  });
});
