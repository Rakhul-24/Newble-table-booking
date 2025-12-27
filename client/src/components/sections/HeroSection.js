// src/components/sections/HeroSection.js
import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';

const HeroSection = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBookTable = () => {
    navigate('/book-table');
  };

  const handleViewMenu = () => {
    navigate('/menucard');
  };

  return (
    <section
      className="hero-section text-white d-flex align-items-center justify-content-center text-center"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '70vh',
        position: 'relative'
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)'
        }}
      ></div>
      <Container className="position-relative">
        <h1 className="display-4 fw-bold mb-3">Welcome to Newble</h1>
        <p className="lead mb-4">Experience Authentic South Indian Taste</p>
        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <Button
            variant="danger"
            size="lg"
            className="rounded-pill px-4"
            onClick={handleBookTable}
          >
            Book a Table
          </Button>
          <Button
            variant="outline-light"
            size="lg"
            className="rounded-pill px-4"
            onClick={handleViewMenu}
          >
            View Menu
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;