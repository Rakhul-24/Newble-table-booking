import React, { useState, useEffect } from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  Badge,
  ListGroup,
  Alert,
  Spinner,
  Button,
  Modal,
} from 'react-bootstrap';
import {
  BiTable,
  BiCheckCircle,
  BiXCircle,
} from 'react-icons/bi';
import API from '../../Api';

const DashboardPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await API.get('/api/orders');
        setOrders(res.data);
      } catch (err) {
        setError('Failed to load your bookings. Please log in again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
    });
  };

  // Handle cancel button click
  const handleCancelClick = (order) => {
    setSelectedOrder(order);
    setShowModal(true);

  };

  // Confirm cancellation (frontend-only)
  const handleConfirmCancel = () => {
    if (!selectedOrder) return;
    setOrders((prevOrders) =>
      prevOrders.map((o) =>
        o._id === selectedOrder._id
          ? { ...o, status: 'Cancelled' }
          : o
      )
    );
    setShowModal(false);
  };

  if (loading) {
    return (
      <Container className="my-5 text-center">
        <Spinner animation="border" variant="danger" />
        <p className="mt-2">Loading your bookings...</p>
      </Container>
    );
  }

  return (
    <Container className="my-4">
      <h2 className="mb-4">Your Bookings</h2>

      {error ? (
        <Alert variant="danger" className="text-center">
          {error}
        </Alert>
      ) : orders.length === 0 ? (
        <div className="text-center text-muted mt-5">No bookings yet.</div>
      ) : (
        <Row xs={1} md={2} lg={2} className="g-4">
          {orders.map((order) => (
            <Col key={order._id}>
              <Card className="h-100 shadow-sm border-0">
                <Card.Body className="p-3">
                  {/* Header: Table + Status */}
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <div className="d-flex align-items-center">
                        <BiTable className="text-primary me-1" />
                        <strong>{order.table.name}</strong>
                      </div>
                      <div className="text-muted small">
                        {formatDate(order.date)} at {order.time}
                      </div>
                    </div>

                    <Badge
                      bg={
                        order.status === 'Cancelled'
                          ? 'secondary'
                          : order.status === 'Completed'
                          ? 'success'
                          : 'info'
                      }
                      pill
                    >
                      <BiCheckCircle size={12} className="me-1" />
                      {order.status}
                    </Badge>
                  </div>

                  {/* Items */}
                  <div className="mb-3">
                    <small className="text-muted">Items:</small>
                    <ListGroup variant="flush" className="mt-1">
                      {order.items.map((item, idx) => (
                        <ListGroup.Item
                          key={idx}
                          className="px-0 py-1 border-0"
                        >
                          <div className="d-flex justify-content-between small">
                            <span>
                              {item.name} × {item.quantity}
                            </span>
                            <span>₹{item.price * item.quantity}</span>
                          </div>
                        </ListGroup.Item>
                      ))}
                    </ListGroup>
                  </div>

                  {/* Total */}
                  <div className="d-flex justify-content-between align-items-center pt-2 border-top">
                    <span className="fw-bold">Total</span>
                    <span className="fw-bold text-danger">
                      ₹{order.total}
                    </span>
                  </div>

                  {/* Cancel Button */}
                  {order.status !== 'Cancelled' && (
                    <div className="text-end mt-3">
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleCancelClick(order)}
                      >
                        <BiXCircle className="me-1" />
                        Cancel Booking
                      </Button>
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      {/* Cancel Confirmation Modal */}
      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Cancel Booking</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to cancel your booking for{' '}
          <strong>{selectedOrder?.table?.name}</strong> on{' '}
          <strong>
            {selectedOrder && formatDate(selectedOrder.date)}
          </strong>{' '}
          at <strong>{selectedOrder?.time}</strong>?
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowModal(false)}
          >
            No, Keep Booking
          </Button>
          <Button variant="danger" onClick={handleConfirmCancel}>
            Yes, Cancel It
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default DashboardPage;
