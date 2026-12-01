import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';

export default function ArticleDetail() {
  const { id } = useParams(); // segment :id de l'URL (/articles/2 -> "2")
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user); // Defi 1 : bouton reserve aux membres connectes
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // GET /api/articles/:id, relance si l'id de l'URL change
  useEffect(() => {
    async function fetchOne() {
      try {
        setLoading(true);
        setError(null);
        const res = await api.get(`/articles/${id}`);
        setArticle(res.data);
      } catch (err) {
        // 404 renvoye par Express, ou serveur injoignable
        setError(err.response?.data?.message || 'Impossible de contacter le serveur Express (port 5000).');
      } finally {
        setLoading(false);
      }
    }
    fetchOne();
  }, [id]);

  // Defi 1 : DELETE /api/articles/:id puis retour au catalogue
  const handleDelete = async () => {
    if (!window.confirm(`Supprimer l'article "${article.titre}" ?`)) return;
    try {
      await api.delete(`/articles/${id}`);
      navigate('/articles');
    } catch (err) {
      setError(err.response?.data?.message || 'La suppression a echoue.');
    }
  };

  if (loading) return <p>Chargement de l'article #{id}...</p>;

  if (error || !article) {
    return (
      <div style={{ background: '#fef2f2', padding: '20px', borderRadius: '8px', color: '#b91c1c' }}>
        <h3>{error || 'Article introuvable.'}</h3>
        <Link to="/articles" style={{ color: '#2563eb', display: 'inline-block', marginTop: '10px' }}>&larr; Retour au catalogue</Link>
      </div>
    );
  }

  return (
    <article style={{ background: 'white', padding: '28px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
      <span className="badge">{article.categorie}</span>
      <h1 style={{ fontSize: '1.8rem', margin: '12px 0 8px' }}>{article.titre}</h1>
      <p style={{ color: '#64748b', marginBottom: '20px' }}>Par <strong>{article.auteur}</strong> &bull; ID #{article.id}</p>
      <p style={{ lineHeight: 1.7, color: '#1e293b' }}>{article.contenu}</p>
      <div style={{ marginTop: '24px', paddingTop: '14px', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/articles" style={{ color: '#2563eb', fontWeight: '600', textDecoration: 'none' }}>&larr; Retour a la liste</Link>
        {user && (
        <button
          onClick={handleDelete}
          style={{ background: '#dc2626', color: 'white', border: 'none', padding: '9px 16px', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}
        >
          Supprimer (JWT)
        </button>
        )}
      </div>
    </article>
  );
}
