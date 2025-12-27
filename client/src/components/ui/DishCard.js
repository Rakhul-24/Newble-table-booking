// src/components/ui/DishCard.js
import React from 'react';
import { Card } from 'react-bootstrap';

const DishCard = ({ name, price, img }) => {
  return (
    <Card className="h-100 border-0 shadow-sm">
      <div
        style={{
          height: '200px',
          backgroundImage: `url(${img})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      ></div>
      <Card.Body className="text-center">
        <Card.Title>{name}</Card.Title>
        <Card.Text className="text-danger fw-bold">{price}</Card.Text>
      </Card.Body>
    </Card>
  );
};

export default DishCard;