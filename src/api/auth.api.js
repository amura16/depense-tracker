import api from './axios';

/**
 * Inscription d'un nouvel utilisateur
 * @param {Object} userData - { name, email, password }
 */
export const registerApi = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

/**
 * Connexion de l'utilisateur
 * @param {Object} credentials - { email, password }
 */
export const loginApi = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

/**
 * Récupération du profil de l'utilisateur connecté
 */
export const getProfileApi = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};