import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import AOS from 'aos';
import 'aos/dist/aos.css';

import { AuthProvider, useAuth } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ToyDetails from './pages/ToyDetails';
import Profile from './pages/Profile';
import ForgotPassword from './pages/ForgotPassword';
import NotFound from './pages/NotFound';

function AppContent() {
  const { loading } = useAuth();

  useEffect(() => {
    console.log('App loading state:', loading);
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, [loading]);

  // Simple test component to verify rendering
  const TestComponent = () => (
    <div style={{ minHeight: '100vh', backgroundColor: 'red', padding: '2rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'white' }}>TEST - App is working!</h1>
      <p style={{ color: 'white', fontSize: '1.25rem', marginTop: '1rem' }}>If you can see this, the app is rendering correctly.</p>
      <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: 'white', color: 'black' }}>
        <p>Tailwind classes test:</p>
        <div className="bg-blue-500 text-white p-4 rounded">This should be blue if Tailwind is working</div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-primary">
        <div className="text-center text-primary-content">
          <div className="loading loading-spinner loading-lg mb-4"></div>
          <p className="text-xl">Loading ToyTopia...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<TestComponent />} />
            <Route path="/home" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route 
              path="/toy/:id" 
              element={
                <ProtectedRoute>
                  <ToyDetails />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/profile" 
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } 
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#03045E',
            color: '#B8FB3C',
          },
        }}
      />
    </Router>
  );
}

function App() {
  console.log('App component rendering');
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
