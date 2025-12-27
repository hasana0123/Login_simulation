import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Dashboard({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:5000/api/auth/logout');
      setUser(null);
      navigate('/login');
    } catch (err) {
      console.error('Logout failed');
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px',color:"black" }}>
      <h1 style={{color:"white"}}>Welcome, {user.first_name} {user.last_name}!</h1>
      <div style={{ background: '#f8f9fa', padding: '20px', marginTop: '20px', borderRadius: '5px' }}>
        <h3>Profile Information</h3>
        <p><strong>Username:</strong> {user.user_name}</p>
        <p><strong>Name:</strong> {user.first_name} {user.last_name}</p>
      </div>
      <button 
        onClick={handleLogout}
        style={{ marginTop: '20px', padding: '10px 20px', background: '#dc3545', color: 'white', border: 'none', cursor: 'pointer' }}
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;