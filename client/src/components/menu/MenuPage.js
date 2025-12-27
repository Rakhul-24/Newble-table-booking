import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Badge, Card, Alert } from 'react-bootstrap';
import { BiCart, BiMinus, BiPlus, BiTrash, BiTable } from 'react-icons/bi';
import { useNavigate, useLocation } from 'react-router-dom';
import API from '../../Api'; // 👈 Axios with auth

const MenuPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { table, date, time } = location.state || {};

  useEffect(() => {
    if (!table || !date || !time) {
      alert('Please book a table first.');
      navigate('/book-table');
    }
  }, [table, date, time, navigate]);

  const menuItems = [
    { id: 1, name: 'Filter Coffee', description: 'Traditional South Indian filter coffee', price: 40, category: 'Beverages' },
    { id: 2, name: 'Lassi', description: 'Refreshing yogurt drink', price: 50, category: 'Beverages' },
    { id: 3, name: 'Masala Chai', description: 'Spiced Indian tea', price: 30, category: 'Beverages' },
    { id: 4, name: 'Idly', description: 'Soft steamed rice cakes served with sambar and chutney', price: 50, category: 'Breakfast' },
    { id: 5, name: 'Burger', description: 'Crispy rice crepe filled with spiced potato masala', price: 90, category: 'Breakfast' },
    { id: 6, name: 'Plain Dosa', description: 'Crispy rice and lentil crepe', price: 70, category: 'Breakfast' },
    { id: 7, name: 'Gulab Jamun', description: 'Sweet milk dumplings in sugar syrup', price: 50, category: 'Desserts' },
    { id: 8, name: 'Payasam', description: 'Traditional South Indian sweet dessert', price: 60, category: 'Desserts' },
    { id: 9, name: 'Chapathi', description: 'Soft whole wheat flatbread served with kurma', price: 70, category: 'Main Course' },
    { id: 10, name: 'Chicken Biryani', description: 'Aromatic basmati rice cooked with tender chicken and spices', price: 160, category: 'Main Course' },
    { id: 11, name: 'Curd Rice', description: 'Cooling yogurt rice tempered with mustard seeds', price: 70, category: 'Main Course' },
    { id: 12, name: 'Meals', description: 'Traditional South Indian thali with rice, sambar, rasam, and sides', price: 120, category: 'Main Course' },
    { id: 13, name: 'Mutton Biryani', description: 'Fragrant basmati rice with succulent mutton pieces', price: 180, category: 'Main Course' },
    { id: 14, name: 'Vegetable Biryani', description: 'Mixed vegetables cooked with spiced basmati rice', price: 140, category: 'Main Course' },
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState({});

  const filteredItems = selectedCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  const handleAddToCart = (item) => {
    setCart(prev => ({ ...prev, [item.id]: (prev[item.id] || 0) + 1 }));
  };

  const handleUpdateQuantity = (itemId, change) => {
    setCart(prev => {
      const newQty = (prev[itemId] || 0) + change;
      if (newQty <= 0) {
        const { [itemId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [itemId]: newQty };
    });
  };

  const handleRemoveItem = (itemId) => {
    setCart(prev => {
      const { [itemId]: _, ...rest } = prev;
      return rest;
    });
  };

  const cartItems = Object.keys(cart).map(itemId => {
    const item = menuItems.find(i => i.id === parseInt(itemId));
    return item ? { ...item, quantity: cart[itemId] } : null;
  }).filter(Boolean);

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // ✅ Send order to backend
  const handleCheckout = async () => {
    if (cartItems.length === 0) return;

    try {
      const orderData = {
        table,
        date,
        time,
        items: cartItems.map(({ id, ...rest }) => rest),
        total: cartTotal
      };

      await API.post('/api/orders', orderData);
      alert('Order placed successfully!');
      navigate('/dashboard'); // Go to real dashboard
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to place order.';
      alert(msg);
    }
  };

  return (
    <Container className="my-5">
      <div className="d-flex justify-content-between align-items-start mb-4">
        <div>
          <h1>Our Menu</h1>
          <p className="text-muted">Discover authentic South Indian flavors</p>
        </div>
        {table && (
          <Card className="bg-light border-0">
            <Card.Body className="py-2 px-3">
              <div className="d-flex align-items-center">
                <BiTable className="me-2 text-danger" />
                <strong>{table.name}</strong>
                {date && time && (
                  <small className="ms-2 text-muted">
                    • {new Date(date).toLocaleDateString()} at {time}
                  </small>
                )}
              </div>
            </Card.Body>
          </Card>
        )}
      </div>
      <div className="d-flex gap-2 mb-4 flex-wrap">
        {['All', 'Beverages', 'Breakfast', 'Desserts', 'Main Course'].map(category => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'danger' : 'outline-danger'}
            size="sm"
            onClick={() => setSelectedCategory(category)}
            className="rounded-pill px-3"
          >
            {category}
          </Button>
        ))}
      </div>
      <Row>
        <Col md={8}>
          <Row className="gy-3">
            {filteredItems.map(item => (
              <Col md={6} key={item.id}>
                <Card className="h-100 border-0 shadow-sm">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="mb-0">{item.name}</h5>
                      <Badge bg="warning" text="dark" className="ms-2">
                        {item.category}
                      </Badge>
                    </div>
                    <p className="text-muted small mb-3">{item.description}</p>
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="fs-5 fw-bold text-danger">₹{item.price}</span>
                      <Button
                        variant="danger"
                        size="sm"
                        className="rounded-pill px-3"
                        onClick={() => handleAddToCart(item)}
                      >
                        + Add
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>
        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Header className="bg-white d-flex align-items-center">
              <BiCart className="me-2" /> <strong>Your Cart</strong>
            </Card.Header>
            <Card.Body>
              {cartItems.length === 0 ? (
                <Alert variant="light" className="text-center py-4">
                  Your cart is empty
                </Alert>
              ) : (
                <>
                  <div className="mb-3">
                    {cartItems.map(item => (
                      <div key={item.id} className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
                        <div>
                          <div>{item.name}</div>
                          <div className="text-muted small">₹{item.price} × {item.quantity}</div>
                        </div>
                        <div className="d-flex align-items-center">
                          <Button variant="light" size="sm" className="rounded-circle me-2" onClick={() => handleUpdateQuantity(item.id, -1)}><BiMinus /></Button>
                          <span className="mx-2">{item.quantity}</span>
                          <Button variant="light" size="sm" className="rounded-circle mx-2" onClick={() => handleUpdateQuantity(item.id, +1)}><BiPlus /></Button>
                          <Button variant="light" size="sm" className="rounded-circle ms-2" onClick={() => handleRemoveItem(item.id)}><BiTrash className="text-danger" /></Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between fw-bold">
                    <span>Total:</span>
                    <span>₹{cartTotal}</span>
                  </div>
                  <Button
                    variant="danger"
                    className="w-100 mt-3 rounded-pill"
                    onClick={handleCheckout}
                    disabled={cartItems.length === 0}
                  >
                    Checkout
                  </Button>
                </>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default MenuPage;