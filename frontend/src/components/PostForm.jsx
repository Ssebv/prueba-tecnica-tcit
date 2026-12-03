import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createPost } from '../store/postsSlice.js';

export default function PostForm() {
  const dispatch = useDispatch();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    const result = await dispatch(createPost({ name, description }));
    setSaving(false);
    if (createPost.fulfilled.match(result)) {
      setName('');
      setDescription('');
    }
  };

  return (
    <form className="row" onSubmit={handleSubmit}>
      <input placeholder="Nombre" value={name} onChange={(event) => setName(event.target.value)} />
      <input
        placeholder="Descripción"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <button type="submit" disabled={saving}>
        Crear
      </button>
    </form>
  );
}
