// src/components/layout/Footer.js
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-5">
      <Container>
        <Row>
          <Col md={3}>
            <h5>About Newble</h5>
            <p className="small">
              Authentic South Indian restaurant serving traditional flavors with a modern touch since 2010.
            </p>
          </Col>
          <Col md={3}>
            <h5>Quick Links</h5>
            <ul className="list-unstyled small">
              <li><a href="#home" className="text-white text-decoration-none">Home</a></li>
              <li><a href="#menu" className="text-white text-decoration-none">Menu</a></li>
              <li><a href="#booking" className="text-white text-decoration-none">Book a Table</a></li>
              <li><a href="#contact" className="text-white text-decoration-none">Contact</a></li>
            </ul>
          </Col>
          <Col md={3}>
            <h5>Contact Info</h5>
            <p className="small">
              📍 123 Food Street, Chennai<br />
              📞 +91 98765 43210<br />
              ✉️ info@newble.com
            </p>
          </Col>
          <Col md={3}>
            <h5>Opening Hours</h5>
            <p className="small">
              Mon–Sun: 8:00 AM – 10:00 PM<br />
              Kitchen closes at 9:30 PM
            </p>
          </Col>
        </Row>
        <hr className="my-4 bg-secondary" />
        <Row>
          <Col className="text-center">
            <p className="mb-0 small">© {new Date().getFullYear()} Newble Restaurant. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;