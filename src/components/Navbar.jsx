import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

// NavLink fournit { isActive } : on ajoute la classe "active" sur l'onglet de la page courante
const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

export default function Navbar() {
  const user = useSelector((state) => state.auth.user); // lecture du Store
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout()); // action auth/logout : vide le Store et localStorage
    navigate('/login');
  };

  return (
    <header style={{ backgroundColor: '#1e3a8a', color: 'white', padding: '14px 20px' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Polytech Portal -- MERN S8</h1>
          <p style={{ fontSize: '0.8rem', color: '#93c5fd' }}>Authentification JWT avec Redux Toolkit</p>
        </div>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <NavLink to="/" end className={linkClass}>Accueil</NavLink>
          <NavLink to="/articles" className={linkClass}>Articles (API)</NavLink>
          <NavLink to="/nouveau" className={linkClass}>+ Publier</NavLink>
          {user ? (
            <>
              <span style={{ fontSize: '0.85rem', marginLeft: '8px', color: '#bfdbfe' }}>{user.name}</span>
              <button onClick={handleLogout} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                Deconnexion
              </button>
            </>
          ) : (
            <NavLink to="/login" className={linkClass}>Connexion</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
