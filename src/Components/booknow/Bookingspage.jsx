import React, { useState } from 'react'
import { Button, ButtonGroup, Card, Col, Container, Form, Row } from 'react-bootstrap'

// Set your real data here
const movies = ['[MOVIE TITLE 1]', '[MOVIE TITLE 2]']
const showtimes = ['[TIME 1]', '[TIME 2]', '[TIME 3]', '[TIME 4]']
const prices = { Standard: 0, VIP: 0 } // price per ticket

const perks = [
  { title: 'Easy Booking', text: 'Pick your movie, date and seats in a few simple steps.' },
  { title: 'Comfort First', text: 'Spacious, premium seating for every screening.' },
  { title: 'Great Experience', text: 'Stunning visuals and immersive sound in every hall.' },
]

const BookingsPage = () => {
  const [booking, setBooking] = useState({
    movie: movies[0],
    date: '',
    time: showtimes[0],
    type: 'Standard',
    qty: 2,
  })

  const update = (field, value) => setBooking({ ...booking, [field]: value })
  const total = prices[booking.type] * booking.qty

  const handleSubmit = (e) => {
    e.preventDefault()
    // send `booking` to your backend here
    alert(`Booking confirmed for ${booking.movie}!`)
  }

  return (
    <div className="bg-black text-white">
      {/* Hero */}
      <Container fluid className="py-5 px-md-5">
        <h1 className="display-4 fw-bold" style={{ color: '#f6d98b' }}>
          Book Your Movie Experience
        </h1>
        <p className="fs-5 mb-1">Your Movie. Your Time. Your Seats.</p>
        <p className="text-light">
          Choose your movie, pick a showtime and reserve your tickets in just a few steps.
        </p>
      </Container>

      {/* Form + Summary */}
      <Container fluid className="pb-5 px-md-5">
        <Form onSubmit={handleSubmit}>
          <Row className="g-4">
            <Col lg={7}>
              <Card bg="dark" text="white" className="border-warning">
                <Card.Body className="p-4">
                  <h2 className="fw-bold mb-4">
                    Select Your <span className="text-warning">Show</span>
                  </h2>

                  <Form.Group className="mb-3" controlId="movie">
                    <Form.Label className="text-warning">Movie</Form.Label>
                    <Form.Select
                      value={booking.movie}
                      onChange={(e) => update('movie', e.target.value)}
                    >
                      {movies.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </Form.Select>
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="date">
                    <Form.Label className="text-warning">Date</Form.Label>
                    <Form.Control
                      type="date"
                      required
                      value={booking.date}
                      onChange={(e) => update('date', e.target.value)}
                    />
                  </Form.Group>

                  <div className="mb-3">
                    <Form.Label className="text-warning">Showtime</Form.Label>
                    <div className="d-flex flex-wrap gap-2">
                      {showtimes.map((t) => (
                        <Button
                          key={t}
                          type="button"
                          variant={booking.time === t ? 'warning' : 'outline-warning'}
                          onClick={() => update('time', t)}
                        >
                          {t}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-3">
                    <Form.Label className="text-warning">Ticket type</Form.Label>
                    <ButtonGroup className="w-100">
                      {Object.keys(prices).map((type) => (
                        <Button
                          key={type}
                          type="button"
                          variant={booking.type === type ? 'warning' : 'outline-warning'}
                          onClick={() => update('type', type)}
                        >
                          {type}
                        </Button>
                      ))}
                    </ButtonGroup>
                  </div>

                  <Form.Group controlId="qty">
                    <Form.Label className="text-warning">Number of tickets</Form.Label>
                    <Form.Control
                      type="number"
                      min="1"
                      value={booking.qty}
                      onChange={(e) => update('qty', Math.max(1, Number(e.target.value)))}
                    />
                  </Form.Group>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={5}>
              <Card bg="dark" text="white" className="border-warning">
                <Card.Body className="p-4">
                  <h2 className="h4 fw-bold text-warning mb-3">Booking Summary</h2>
                  {[
                    ['Movie', booking.movie],
                    ['Date', booking.date || '[DATE]'],
                    ['Showtime', booking.time],
                    ['Ticket type', booking.type],
                    ['Tickets', booking.qty],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="d-flex justify-content-between py-2 border-bottom border-secondary"
                    >
                      <span className="text-light">{label}</span>
                      <span className="fw-semibold">{value}</span>
                    </div>
                  ))}
                  <div className="d-flex justify-content-between fs-4 fw-bold py-3">
                    <span>Total</span>
                    <span className="text-warning">{total}</span>
                  </div>
                  <Button type="submit" variant="warning" size="lg" className="fw-bold w-100">
                    Confirm Booking
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Form>
      </Container>

      {/* Perks */}
      <Container fluid className="pb-5 px-md-5">
        <Row className="g-3">
          {perks.map((p) => (
            <Col md={4} key={p.title}>
              <Card bg="dark" text="white" className="h-100 border-warning">
                <Card.Body>
                  <Card.Title className="text-warning">{p.title}</Card.Title>
                  <Card.Text>{p.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Promise */}
      <Container fluid className="py-4 px-md-5 border-top border-warning">
        <Row className="align-items-center">
          <Col md={8}>
            <h2 className="text-warning">Our Promise</h2>
            <p className="fst-italic fw-bold mb-0">
              Come for the movies. <span className="text-warning">Stay for the experience.</span>
            </p>
          </Col>
          <Col md={4} className="text-md-end mt-3 mt-md-0">
            <span className="border border-warning rounded-pill px-4 py-2">
              Where Stories Come Alive
            </span>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default BookingsPage