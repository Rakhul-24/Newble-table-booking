// src/components/sections/FeaturesSection.js
import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const features = [
  { icon: 'bi-calendar-check', title: 'Easy Booking', desc: 'Reserve your table in seconds' },
  { icon: 'bi-utensils', title: 'Authentic Cuisine', desc: 'Traditional South Indian recipes' },
  { icon: 'bi-award', title: 'Premium Quality', desc: 'Fresh ingredients, expert chefs' },
  { icon: 'bi-clock', title: 'Quick Service', desc: 'Fast and efficient dining' }
];

const FeaturesSection = () => {
  return (
    <section className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-5">Why Choose Newble?</h2>
        <Row className="gy-4">
          {features.map((item, idx) => (
            <Col md={3} key={idx}>
              <Card className="text-center p-4 h-100 border-0 shadow-sm">
                <div className="mb-3">
                  <i className={`${item.icon} fs-2 text-danger`}></i>
                </div>
                <Card.Title>{item.title}</Card.Title>
                <Card.Text className="text-muted">{item.desc}</Card.Text>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default FeaturesSection;