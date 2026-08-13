import { useState, useEffect } from 'react';

function App() {
  const [shows, setShows] = useState([]);
  const [formData, setFormData] = useState({
    titulo_pelicula: '',
    sala: '',
    precio: '',
    asientos_disponibles: ''
  });

  const fetchShows = async () => {
    try {
      const res = await fetch('http://127.0.0.1:8000/api/shows/');
      const data = await res.json();
      setShows(data.results || data);
    } catch (err) {
      console.error("Error al cargar registros:", err);
    }
  };

  useEffect(() => {
    fetchShows();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://127.0.0.1:8000/api/shows/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setFormData({ titulo_pelicula: '', sala: '', precio: '', asientos_disponibles: '' });
        fetchShows();
      }
    } catch (err) {
      console.error("Error al guardar:", err);
    }
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h2> Gestión de Cine - React Frontend</h2>
      
      {/* FORMULARIO */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '30px', background: '#222', padding: '20px', borderRadius: '8px' }}>
        <h3>Agregar Nueva Película</h3>
        <div style={{ display: 'grid', gap: '10px' }}>
          <input name="titulo_pelicula" placeholder="Título de Película" value={formData.titulo_pelicula} onChange={handleChange} required style={{ padding: '8px' }} />
          <input name="sala" placeholder="Sala" value={formData.sala} onChange={handleChange} required style={{ padding: '8px' }} />
          <input name="precio" placeholder="Precio (ej. 7.50)" value={formData.precio} onChange={handleChange} required style={{ padding: '8px' }} />
          <input name="asientos_disponibles" placeholder="Asientos Disponibles" type="number" value={formData.asientos_disponibles} onChange={handleChange} required style={{ padding: '8px' }} />
          <button type="submit" style={{ padding: '10px', background: '#007bff', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
            Guardar Registro
          </button>
        </div>
      </form>

      {/* LISTADO */}
      <h3>Listado de Cartelera</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {shows.map((show, idx) => (
          <li key={idx} style={{ background: '#333', color: '#fff', padding: '15px', marginBottom: '10px', borderRadius: '5px' }}>
            <strong>{show.titulo_pelicula}</strong> - {show.sala} | ${show.precio} |  Asientos: {show.asientos_disponibles}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;