import React from 'react'
import { Button, Card, Col, Container, Form, Row } from 'react-bootstrap'

const info = [
  { icon: '📍', title: 'Visit Us', text: '[YOUR ADDRESS]' },
  { icon: '📞', title: 'Call Us', text: '07045650572' },
  { icon: '✉️', title: 'Email Us', text: 'aremuayomide463@gmail.com' },
  { icon: '🕒', title: 'Opening Hours', text: '12AM-8PM' },
]

const ContactUsPage = () => {
  const handleSubmit = (e) => {
    e.preventDefault()
    // connect this to your backend or email service later
    alert('Thanks! Your message has been sent.')
  }

  return (
    <div className="bg-black text-white">
      {/* Hero */}
      <Container fluid className="py-5 px-md-5">
        <h1 className="display-4 fw-bold" style={{ color: '#f6d98b' }}>
          Get in Touch With LUMA Cinemas
        </h1>
        <p className="fs-5 mb-1">We'd Love to Hear From You.</p>
        <p className="text-light">
          Questions about showtimes, private bookings or your next visit? Send us a message or
          reach us using the details below.
        </p>
      </Container>

      

      {/* Info + Form */}
      <Container fluid className="pb-5 px-md-5">
        <Row className="g-4">
          <Col lg={5}>
            {info.map((item) => (
              <Card bg="dark" text="white" className="border-warning mb-3" key={item.title}>
                <Card.Body className="d-flex align-items-center gap-3">
                  <div className="fs-2">{item.icon}</div>
                  <div>
                    <Card.Title className="text-warning mb-1">{item.title}</Card.Title>
                    <Card.Text className="mb-0">{item.text}</Card.Text>
                  </div>
                </Card.Body>
              </Card>
            ))}
          </Col>

          <Col lg={7}>
            <Card bg="dark" text="white" className="border-warning">
              <Card.Body className="p-4">
                <h2 className="fw-bold mb-4">
                  Send Us a <span className="text-warning">Message</span>
                </h2>
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3" controlId="name">
                    <Form.Label className="text-warning">Full name</Form.Label>
                    <Form.Control type="text" placeholder="Your name" required />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="email">
                    <Form.Label className="text-warning">Email address</Form.Label>
                    <Form.Control type="email" placeholder="you@example.com" required />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="phone">
                    <Form.Label className="text-warning">Phone number</Form.Label>
                    <Form.Control type="tel" placeholder="Your phone number" />
                  </Form.Group>

                  <Form.Group className="mb-4" controlId="message">
                    <Form.Label className="text-warning">Message</Form.Label>
                    <Form.Control as="textarea" rows={5} placeholder="How can we help?" required />
                  </Form.Group>

                  <Button type="submit" variant="warning" className="fw-bold w-100">
                    Send Message
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Footer promise */}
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

export default ContactUsPage