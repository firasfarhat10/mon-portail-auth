import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

export default function Login() {
  const [email, setEmail] = useState('etudiant@polytecsousse.tn');
  const [password, setPassword] = useState('mern2026');
  const [erreur, setErreur] = useState('');
  const [envoi, setEnvoi] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      setEnvoi(true);
      // 1. Express verifie le mot de passe (bcrypt.compare) et renvoie { token, user }
      const res = await api.post('/auth/login', { email, password });
      // 2. Le Store Redux (et localStorage) memorisent la session : action auth/loginSuccess
      dispatch(loginSuccess({ token: res.data.token, user: res.data.user }));
      // 3. Redirection SPA
      navigate('/articles');
    } catch (err) {
      setErreur(err.response?.data?.message || 'Impossible de contacter le serveur Express (port 5000).');
    } finally {
      setEnvoi(false);
    }
  };

  return (
    <div style={{ maxWidth: '420px', margin: '24px auto', background: 'white', padding: '26px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
      <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '14px' }}>Connexion (JWT + Redux)</h2>
      {erreur && <p style={{ background: '#fef2f2', color: '#b91c1c', padding: '10px', borderRadius: '6px', marginBottom: '12px' }}>{erreur}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input type="email" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
        <input type="password" placeholder="Mot de passe" required value={password} onChange={(e) => setPassword(e.target.value)} style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
        <button type="submit" className="btn-primary" disabled={envoi}>{envoi ? 'Connexion...' : 'Se connecter'}</button>
      </form>
      <p style={{ marginTop: '14px', fontSize: '0.85rem' }}>Pas de compte ? <Link to="/register">Creer un compte</Link></p>
    </div>
  );
}
