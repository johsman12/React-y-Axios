import { useState, useEffect } from 'react';
import axios from 'axios';
import Posts from './components/Posts';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        setUsers(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Hubo un error obteniendo los datos:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Cargando usuarios...</p>;

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Directorio de Usuarios SENA</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id} style={{ marginBottom: '10px' }}>
            <strong>{user.name}</strong> - <em>{user.email}</em>
          </li>
        ))}
      </ul>

      <hr style={{ margin: '30px 0' }} />

      {/* Aquí cargamos la actividad de transferencia */}
      <Posts />
    </div>
  );
}

export default App;