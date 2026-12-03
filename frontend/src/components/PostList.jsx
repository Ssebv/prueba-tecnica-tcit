import { useDispatch, useSelector } from 'react-redux';
import { deletePost, selectFilteredPosts } from '../store/postsSlice.js';

export default function PostList() {
  const dispatch = useDispatch();
  const posts = useSelector(selectFilteredPosts);
  const status = useSelector((state) => state.posts.status);

  if (status === 'loading') return <p className="message">Cargando…</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Descripción</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
        {posts.length === 0 ? (
          <tr>
            <td colSpan="3" className="message">
              No hay posts
            </td>
          </tr>
        ) : (
          posts.map((post) => (
            <tr key={post.id}>
              <td>{post.name}</td>
              <td>{post.description}</td>
              <td>
                <button className="link" onClick={() => dispatch(deletePost(post.id))}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
