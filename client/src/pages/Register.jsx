import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Register = () => {
  const [formData, setFormData] = useState({ username: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return setError('Les mots de passe ne correspondent pas');
    }
    try {
      await api.post('/auth/register', {
        username: formData.username,
        password: formData.password
      });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.msg || "Erreur lors de l'inscription");
    }
  };

  return (
    <div className="auth-container">
      <h2>Créer un compte TechNova</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Nom d'utilisateur" required
          onChange={(e) => setFormData({...formData, username: e.target.value})} />
        <input type="password" placeholder="Mot de passe" required
          onChange={(e) => setFormData({...formData, password: e.target.value})} />
        <input type="password" placeholder="Confirmer le mot de passe" required
          onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} />
        <button type="submit">S'inscrire</button>
      </form>
    </div>
  );
};

export default Register;