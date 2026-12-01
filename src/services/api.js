import axios from 'axios';
import { store } from '../redux/store';
import { logout } from '../redux/authSlice';

// Instance Axios centralisee : l'adresse de l'API Express n'est ecrite qu'ici
const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});

// Intercepteur de requete : ajoute automatiquement le jeton JWT a chaque appel.
// api.js n'est pas un composant React : on lit le Store avec store.getState() (pas useSelector).
api.interceptors.request.use((config) => {
  const token = store.getState().auth.token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config; // indispensable : rend la configuration modifiee a Axios
});

// Defi 2 : intercepteur de reponse. Un 401 sur une route privee = jeton expire ou invalide
// -> on vide la session Redux + localStorage et on renvoie vers /login.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLoginRequest = error.config?.url?.includes('/auth/login');
    if (error.response?.status === 401 && !isLoginRequest && store.getState().auth.token) {
      store.dispatch(logout());
      window.location.assign('/login');
    }
    return Promise.reject(error);
  }
);

export default api;
