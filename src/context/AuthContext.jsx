import { createContext, useState, useEffect, useContext } from 'react';
import { loginApi, registerApi, getProfileApi } from '../api/auth.api';

// 1. Création du contexte
const AuthContext = createContext(null);

// 2. Provider qui englobera l'application
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Vérification initiale du token au démarrage de l'application
  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          // Vérification de la validité du token auprès du serveur
          const userData = await getProfileApi();
          setUser(userData);
        } catch (err) {
          console.error('Session expirée ou invalide:', err);
          logout();
        }
      }
      setLoading(false);
    };

    initAuth();
  }, [token]);

  /**
   * Connexion de l'utilisateur
   * @param {Object} credentials - { email, password }
   */
  const login = async (credentials) => {
    setError(null);
    try {
      const data = await loginApi(credentials);
      // Attend un retour backend du type : { token: '...', user: { ... } }
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setUser(data.user);
      return data;
    } catch (err) {
      const message = err.response?.data?.message || 'Échec de la connexion';
      setError(message);
      throw new Error(message);
    }
  };

  /**
   * Inscription d'un nouvel utilisateur
   * @param {Object} userData - { name, email, password }
   */
  const register = async (userData) => {
    setError(null);
    try {
      const data = await registerApi(userData);
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setUser(data.user);
      return data;
    } catch (err) {
      const message = err.response?.data?.message || "Échec de l'inscription";
      setError(message);
      throw new Error(message);
    }
  };

  /**
   * Déconnexion de l'utilisateur
   */
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setError(null);
  };

  const value = {
    user,
    token,
    loading,
    error,
    isAuthenticated: !!user,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

// 3. Hook personnalisé pour consommer le contexte facilement
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé à l\'intérieur d\'un AuthProvider');
  }
  return context;
};