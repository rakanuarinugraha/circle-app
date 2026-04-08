import { useState } from 'react'
import axios from 'axios'

function App() {
  const [users, setUsers] = useState<any[]>([])
  
  const testConnection = async () => {
    try {
      const response = await axios.get('http://localhost:3000/users')
      setUsers(response.data)
      alert("Koneksi ke Backend Berhasil!")
    } catch (error) {
      console.error(error)
      alert("Gagal connect ke backend. Pastikan backend sudah nyala!")
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Circle App Connection Test</h1>
      
      <button onClick={testConnection}>
        Cek Koneksi ke Backend
      </button>

      <div style={{ marginTop: '20px' }}>
        <h3>Data User dari Database:</h3>
        {users.length === 0 ? (
          <p>Belum ada data / belum ditekan tombolnya.</p>
        ) : (
          <ul>
            {users.map((user: any) => (
              <li key={user.id}>{user.username} - {user.email}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App