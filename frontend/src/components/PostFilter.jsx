import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setFilter } from '../store/postsSlice.js';

export default function PostFilter() {
  const dispatch = useDispatch();
  const [text, setText] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(setFilter(text));
  };

  return (
    <form className="row" onSubmit={handleSubmit}>
      <input
        placeholder="Filtro de nombre"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button type="submit">Buscar</button>
    </form>
  );
}
