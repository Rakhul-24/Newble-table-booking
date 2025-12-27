// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ProtectedRoute from './components/layout/ProtectedRoute';
import HeroSection from './components/sections/HeroSection';
import FeaturesSection from './components/sections/FeaturesSection';
import DishesSection from './components/sections/DishesSection';
import LoginForm from './components/auth/LoginForm';
import SignUpForm from './components/auth/SignUpForm';
import MenuPage from './components/menu/MenuPage';
import Menucard from './components/menu/Menucard';
import BookTablePage from './components/booking/BookTablePage';
import DashboardPage from './components/dashboard/DashboardPage';
import './App.css';

// Footer wrapper that hides on specific pages
const FooterWrapper = () => {
  const location = useLocation();
  const hideFooterPaths = ['/book-table', '/menu', '/menucard', '/dashboard'];

  if (hideFooterPaths.includes(location.pathname)) {
    return null;
  }

  return <Footer />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Header />
          <Routes>
            <Route path="/" element={
              <>
                <HeroSection />
                <FeaturesSection />
                <DishesSection />
              </>
            } />
            <Route path="/signin" element={<LoginForm />} />
            <Route path="/signup" element={<SignUpForm />} />
            <Route path="/menu" element={
              <ProtectedRoute>
                <MenuPage />
              </ProtectedRoute>
            } />
            <Route path="/menucard" element={<Menucard />} />
            <Route path="/book-table" element={
              <ProtectedRoute>
                <BookTablePage />
              </ProtectedRoute>
            } />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            } />
          </Routes>
          <FooterWrapper />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;