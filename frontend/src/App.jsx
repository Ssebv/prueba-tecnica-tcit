import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchHealth } from './store/healthSlice.js';

export default function App() {
  const dispatch = useDispatch();
  const { status, message, database } = useSelector((state) => state.health);

  useEffect(() => {
    dispatch(fetchHealth());
  }, [dispatch]);

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem' }}>
      <h1>Posts · TCIT</h1>
      {status === 'loading' && <p>Conectando con la API…</p>}
      {status === 'failed' && <p>No se pudo conectar con la API.</p>}
      {status === 'succeeded' && (
        <p>
          {message} — base de datos: <strong>{database}</strong>
        </p>
      )}
    </main>
  );
}
