import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Alert, Spinner } from 'react-bootstrap';
import { BiCalendar, BiTime, BiUser, BiCheckCircle } from 'react-icons/bi';
import { useNavigate } from 'react-router-dom';
import API from '../../Api';

const generateTimeSlots = () => {
  const slots = [];
  let currentHour = 11;
  let currentMinute = 0;
  while (currentHour < 22 || (currentHour === 22 && currentMinute === 0)) {
    const h = currentHour;
    const m = currentMinute.toString().padStart(2, '0');
    const period = h >= 12 ? 'PM' : 'AM';
    const displayHour = h === 0 ? 12 : h > 12 ? h - 12 : h;
    const time24 = `${h.toString().padStart(2, '0')}:${m}`;
    const time12 = `${displayHour}:${m} ${period}`;
    slots.push({ value: time24, label: time12 });
    currentMinute += 75;
    if (currentMinute >= 60) {
      currentHour += Math.floor(currentMinute / 60);
      currentMinute = currentMinute % 60;
    }
  }
  return slots;
};

const BookTablePage = () => {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedTable, setSelectedTable] = useState(null);
  const [availableTables, setAvailableTables] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const timeSlots = generateTimeSlots();

  const handleSetTime = async () => {
    if (!selectedDate || !selectedTime) {
      setError('Please select both date and time.');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const res = await API.get(`/api/tables?date=${selectedDate}&time=${selectedTime}`);
      setAvailableTables(res.data || []);
    } catch (err) {
      setError('Failed to load table availability.');
      setAvailableTables([]);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleTableSelect = (table) => {
    if (table.isAvailable) {
      setSelectedTable(table);
    } else {
      alert('This table is already booked for the selected time.');
    }
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime || !selectedTable) {
      alert('Please select date, time, and an available table.');
      return;
    }
    if (!selectedTable.isAvailable) {
      alert('This table is not available.');
      return;
    }
    navigate('/menu', {
      state: { table: selectedTable, date: selectedDate, time: selectedTime },
    });
  };

  return (
    <Container className="my-5">
      <h1>Book a Table</h1>
      <p className="text-muted">Select your preferred table and time slot</p>
      {error && <Alert variant="danger" className="text-center">{error}</Alert>}
      <Row>
        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Header className="bg-white">
              <h5>Booking Details</h5>
            </Card.Header>
            <Card.Body>
              <Form onSubmit={handleConfirmBooking}>
                <Form.Group className="mb-3" controlId="formDate">
                  <Form.Label><BiCalendar className="me-2" /> Date</Form.Label>
                  <Form.Control
                    type="date"
                    value={selectedDate}
                    onChange={(e) => {
                      setSelectedDate(e.target.value);
                      setError('');
                      setAvailableTables([]);
                    }}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formTime">
                  <Form.Label><BiTime className="me-2" /> Time</Form.Label>
                  <Form.Select
                    value={selectedTime}
                    onChange={(e) => {
                      setSelectedTime(e.target.value);
                      setError('');
                      setAvailableTables([]);
                    }}
                    required
                  >
                    <option value="">Select a time</option>
                    {timeSlots.map((slot) => (
                      <option key={slot.value} value={slot.value}>
                        {slot.label}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
                <div className="mb-3 p-3 bg-light rounded">
                  <h6 className="mb-2"><strong>Booking Information:</strong></h6>
                  <div className="mb-2">
                    <strong>Slot Duration:</strong> 1 hour
                  </div>
                  <div className="mb-2">
                    <strong>Cooldown Period:</strong> 15 minutes
                  </div>
                </div>
                <Button
                  variant="outline-primary"
                  type="button"
                  className="w-100 rounded-pill mb-3"
                  onClick={handleSetTime}
                  disabled={!selectedDate || !selectedTime || loading}
                >
                  {loading ? (
                    <>
                      <Spinner as="span" animation="border" size="sm" className="me-2" />
                      Loading...
                    </>
                  ) : (
                    'Set Time'
                  )}
                </Button>
                <Button
                  variant="danger"
                  type="submit"
                  className="w-100 rounded-pill"
                  disabled={!selectedDate || !selectedTime || !selectedTable}
                >
                  Confirm Booking
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
        <Col md={8}>
          <h3>Available Tables</h3>
          {loading ? (
            <div className="text-center my-5">
              <Spinner animation="border" variant="primary" />
              <p className="mt-2">Checking availability...</p>
            </div>
          ) : availableTables.length > 0 ? (
            <Row className="gy-3 mt-3">
              {availableTables.map((table) => (
                <Col md={4} key={table.id}>
                  <Card
                    onClick={() => handleTableSelect(table)}
                    style={{
                      cursor: table.isAvailable ? 'pointer' : 'not-allowed',
                      backgroundColor: table.isAvailable ? '#28a745' : '#dc3545',
                      color: 'white',
                      opacity: table.isAvailable ? 1 : 0.7,
                      position: 'relative',
                    }}
                    className="h-100 shadow-sm"
                  >
                    <Card.Body className="d-flex flex-column justify-content-between">
                      <h5 className="mb-3">{table.name}</h5>
                      <div className="d-flex align-items-center">
                        <BiUser className="me-1" />
                        <span>{table.seats} seats</span>
                      </div>
                    </Card.Body>
                    {selectedTable?.id === table.id && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '8px',
                          right: '8px',
                          background: '#fff',
                          borderRadius: '50%',
                          width: '28px',
                          height: '28px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <BiCheckCircle
                          color={table.isAvailable ? '#28a745' : '#dc3545'}
                          size={16}
                        />
                      </div>
                    )}
                  </Card>
                </Col>
              ))}
            </Row>
          ) : availableTables.length === 0 && !loading && (selectedDate && selectedTime) ? (
            <Alert variant="info" className="mt-3 text-center">
              No tables available at this time.
            </Alert>
          ) : (
            <p className="text-muted mt-3">Click "Set Time" to check availability.</p>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default BookTablePage;