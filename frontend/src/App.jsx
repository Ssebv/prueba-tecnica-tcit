import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from './store/postsSlice.js';
import PostFilter from './components/PostFilter.jsx';
import PostList from './components/PostList.jsx';
import PostForm from './components/PostForm.jsx';

export default function App() {
  const dispatch = useDispatch();
  const error = useSelector((state) => state.posts.error);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  return (
    <main>
      <h1>Posts</h1>
      <PostFilter />
      <PostList />
      <PostForm />
      {error && <p className="error">{error}</p>}
    </main>
  );
}
