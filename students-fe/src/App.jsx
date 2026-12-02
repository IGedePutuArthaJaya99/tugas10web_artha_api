import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function ambilData() {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('http://localhost:3001/students');
        const data = await response.json();
        setStudents(data);
      } catch (err) {
        setError('Gagal memuat data mahasiswa.');
      } finally {
        setLoading(false);
      }
    }

    ambilData();
  }, []);

  async function hapusMahasiswa(id) {
    try {
      const response = await fetch(`http://localhost:3001/students/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        setStudents(students.filter((mhs) => mhs.id !== id));
      }
    } catch (err) {
      setError('Gagal menghapus mahasiswa.');
    }
  }

  if (loading) return <p>Memuat data...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="container">
      <h2>Daftar Mahasiswa</h2>
      {students.length === 0 ? (
        <p>Belum ada data mahasiswa.</p>
      ) : (
        <ul className="daftar-mahasiswa">
          {students.map((mhs) => (
            <li key={mhs.id} className="item-mahasiswa">
              <div>
                <strong>{mhs.name}</strong> ({mhs.major})
                <br />
                <span>{mhs.email}</span>
              </div>
              <button onClick={() => hapusMahasiswa(mhs.id)}>Hapus</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;