import { useState, useEffect } from 'react';
import axios from 'axios';

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        setPosts(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error al cargar publicaciones:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Cargando publicaciones...</p>;

  return (
    <div style={{ marginTop: '20px' }}>
      <h2>Publicaciones</h2>
      <ul>
        {posts.slice(0, 10).map((post) => (
          <li key={post.id} style={{ marginBottom: '6px' }}>
            {post.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Posts;