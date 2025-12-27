// src/components/sections/DishesSection.js
import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import DishCard from '../ui/DishCard';


const dishes = [
  { name: 'Burger', price: '₹90', img: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=600&q=80' },
  { name: 'Idly', price: '₹50', img: 'https://images.unsplash.com/photo-1626082927389-6cd68f0dd73c?auto=format&fit=crop&w=600&q=80' },
  { name: 'Biryani', price: '₹160', img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80' },
  { name: 'Chapathi', price: '₹70', img: 'https://images.unsplash.com/photo-1632265017242-6b62e1c2c9a0?auto=format&fit=crop&w=600&q=80' }
];

const DishesSection = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleViewFullMenu = () => {
    navigate('/signin', { state: { from: location } });
  };

  return (
    <section className="py-5">
      <Container>
        <h2 className="text-center mb-3">Signature Dishes</h2>
        <p className="text-center text-muted mb-5">
          Savor the flavors of authentic South Indian cuisine
        </p>
        <Row className="gy-4">
          {dishes.map((dish, idx) => (
            <Col md={3} key={idx}>
              <DishCard name={dish.name} price={dish.price} img={dish.img} />
            </Col>
          ))}
        </Row>
        <div className="text-center mt-5">
          {/* <Button
            variant="outline-danger"
            className="rounded-pill px-4"
            onClick={handleViewFullMenu} // 👈 Protected
          >
            View Full Menu
          </Button> */}
        </div>
      </Container>
    </section>
  );
};

export default DishesSection;