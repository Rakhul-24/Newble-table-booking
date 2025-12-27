// src/components/layout/Header.js
import React from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import { BiHome, BiCalendar, BiFoodMenu, BiGrid, BiLogOut } from 'react-icons/bi';
import { useAuth } from '../../contexts/AuthContext';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoggedIn, user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleProtectedAction = () => {
    navigate('/signin', { state: { from: location } });
  };

  return (
    <Navbar bg="white" expand="lg" className="py-3 shadow-sm border-bottom" style={{ borderColor: '#8B2E40' }}>
      <Container>
        <Navbar.Brand
          style={{ fontWeight: 'bold', color: '#8B2E40', cursor: 'pointer' }}
          onClick={() => navigate('/')}
        >
          Newble
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav" className="justify-content-end">
          {isLoggedIn ? (
            // 👤 Logged-in user nav — with Home
            <Nav className="align-items-center">
              <Nav.Link onClick={() => navigate('/')} className="d-flex align-items-center me-3">
                <BiHome className="me-2" /> Home
              </Nav.Link>
              <Nav.Link onClick={() => navigate('/book-table')} className="d-flex align-items-center me-3">
                <BiCalendar className="me-2" /> Book Table
              </Nav.Link>
              <Nav.Link onClick={() => navigate('/menucard')} className="d-flex align-items-center me-3">
                <BiFoodMenu className="me-2" /> Menu
              </Nav.Link>
              <Nav.Link onClick={() => navigate('/dashboard')} className="d-flex align-items-center me-3">
                <BiGrid className="me-2" /> Dashboard
              </Nav.Link>
              <div className="me-3 text-muted small">
                Welcome, {user?.fullName || 'User'}!
              </div>
              <Button
                variant="outline-secondary"
                className="d-flex align-items-center rounded-pill px-3"
                onClick={handleLogout}
              >
                <BiLogOut className="me-2" /> Sign Out
              </Button>
            </Nav>
          ) : (
            // 👥 Guest user nav — with Home
            <Nav className="align-items-center">
              <Nav.Link onClick={() => navigate('/')} className="d-flex align-items-center me-3">
                <BiHome className="me-2" /> Home
              </Nav.Link>
              <Button
                variant="link"
                className="d-flex align-items-center text-dark me-3"
                onClick={handleProtectedAction}
              >
                <i className="bi bi-person me-2"></i> Sign In
              </Button>
              <Button
                variant="danger"
                className="rounded-pill px-4"
                onClick={handleProtectedAction}
              >
                Get Started
              </Button>
            </Nav>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;