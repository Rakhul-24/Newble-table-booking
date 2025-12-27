// src/components/auth/SignUpForm.js
import React, { useState } from 'react';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import API from '../../Api'; // 👈 Import the Axios instance

const SignUpForm = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // ✅ Use API.post (Axios)
      const res = await API.post('/api/auth/signup', {
        fullName,
        email,
        password,
      });

      const { token, user } = res.data;

      // Use the login function from AuthContext
      login(token, user);

      alert('Account created successfully!');
      navigate('/');
    } catch (error) {
      // Axios error structure
      const message =
        error.response?.data?.message ||
        error.message ||
        'Sign up failed. Please try again.';
      alert(message);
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
            <h3 className="text-center mb-4">Create Account</h3>
            <p className="text-center text-muted mb-4">
              Sign up to start booking tables and ordering food
            </p>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="formFullName">
                <Form.Label>Full Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="John Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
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
                  minLength={6}
                />
              </Form.Group>

              <Button
                variant="danger"
                type="submit"
                className="w-100 mt-3"
                disabled={loading}
              >
                {loading ? 'Creating Account...' : 'Sign Up'}
              </Button>
            </Form>

            <div className="text-center mt-3">
              Already have an account?{' '}
              <a href="/signin" style={{ color: '#8B2E40', textDecoration: 'none' }}>
                Sign in
              </a>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default SignUpForm;