// src/components/auth/LoginForm.js
import React, { useState, useEffect } from 'react';
import { Form, Button, Container, Row, Col, Alert } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import API from '../../Api';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const location = useLocation();
  const { isLoggedIn, login } = useAuth();

  const from = location.state?.from?.pathname || '/';

  useEffect(() => {
    if (isLoggedIn) {
      navigate(from, { replace: true });
    }
  }, [isLoggedIn, navigate, from]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await API.post('/api/auth/signin', {
        email,
        password,
      });

      const { token, user } = res.data;

      // Use the login function from AuthContext
      login(token, user);

      navigate(from, { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Login failed. Please check your credentials.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={6}>
          <div className="p-4 bg-white rounded shadow-sm">
            <div className="text-center mb-4">
              <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#8B2E40' }}>
                Newble
              </span>
            </div>
            <h3 className="text-center mb-4">Welcome Back</h3>
            <p className="text-center text-muted mb-4">
              Sign in to your account to continue
            </p>

            {error && (
              <Alert variant="danger" className="text-center" onClose={() => setError('')} dismissible>
                {error}
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoFocus
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </Form.Group>

              <Button
                variant="danger"
                type="submit"
                className="w-100 mt-3 rounded-pill"
                disabled={loading}
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </Button>
            </Form>

            <div className="text-center mt-3">
              Don't have an account?{' '}
              <a href="/signup" style={{ color: '#8B2E40', textDecoration: 'none' }}>
                Sign up
              </a>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default LoginForm;