import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Layout from './components/common/Layout';
import ErrorBoundary from './components/common/ErrorBoundary';
import ProtectedRoute from './components/common/ProtectedRoute';
import LoginForm from './components/auth/LoginForm';
import Dashboard from './components/dashboard/Dashboard';
import UserList from './features/users/components/UserList';
import CryptoList from './features/crypto/components/CryptoList';
import WeatherDisplay from './features/weather/components/WeatherDisplay';
import PokemonBrowser from './features/extras/components/PokemonBrowser';
import DogGallery from './features/extras/components/DogGallery';
import { useAuthStore } from './store/authStore';
import './styles/theme.css';
import './App.css';

// Create a React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

function App() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <Router>
          <Layout>
            <Routes>
              <Route
                path="/login"
                element={isAuthenticated ? <Navigate to="/" replace /> : <LoginForm />}
              />
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/users"
                element={
                  <ProtectedRoute>
                    <UserList />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/crypto"
                element={
                  <ProtectedRoute>
                    <CryptoList />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/weather"
                element={
                  <ProtectedRoute>
                    <WeatherDisplay />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/pokemon"
                element={
                  <ProtectedRoute>
                    <PokemonBrowser />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dogs"
                element={
                  <ProtectedRoute>
                    <DogGallery />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </Router>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;