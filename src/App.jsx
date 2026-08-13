import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context';
import PrivateRoute from './components/common/PrivateRoute';
import Navbar from './components/common/Navbar';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
          {/* Barre de navigation globale */}
          <Navbar />

          {/* Gestionnaire des routes de l'application */}
          <main className="flex-1">
            <Routes>
              {/* Routes publiques */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* Routes protégées (nécessitent d'être connecté) */}
              <Route element={<PrivateRoute />}>
                <Route path="/" element={<DashboardPage />} />
              </Route>

              {/* Route de secours (Redirection ou 404 simple) */}
              <Route path="*" element={<LoginPage />} />
            </Routes>
          </main>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}