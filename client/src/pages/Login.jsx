import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Login = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', formData);
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
      window.location.reload(); // Pour rafraîchir l'état de l'auth dans App.jsx
    } catch (err) {
      setError(err.response?.data?.msg || 'Erreur de connexion');
    }
  };

  return (
    <div className="login-container">
      <h2>Connexion TechNova</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Nom d'utilisateur" 
          onChange={(e) => setFormData({...formData, username: e.target.value})}
          required 
        />
        <input 
          type="password" 
          placeholder="Mot de passe" 
          onChange={(e) => setFormData({...formData, password: e.target.value})}
          required 
        />
        <button type="submit">Se connecter</button>
      </form>
    </div>
  );
};

export default Login;