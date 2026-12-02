import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'


const features = [
  {
    icon: '4K',
    title: 'Stunning Visuals',
    text: 'Crystal-clear quality with the latest projection technology.',
  },
  {
    icon: '🔊',
    title: 'Immersive Sound',
    text: 'Powerful, immersive audio that puts you right in the heart of the action.',
  },
  {
    icon: '🛋️',
    title: 'Ultimate Comfort',
    text: 'Spacious seating, premium ambience, and attention to every detail.',
  },
  {
    icon: '🍿',
    title: 'Tasty Treats',
    text: 'A wide range of snacks and drinks to complete your movie experience.',
  },
  {
    icon: '❤️',
    title: 'Memorable Moments',
    text: 'Because every movie you watch with us becomes a memory.',
  },
]

const WhyChooseLuma = () => {
  return (
    <Container fluid className="luma-section py-5 px-3 px-md-5">
      {/* Heading */}
      <h2 className="text-center fw-bold mb-5">
        Why Choose <span className="luma-gold">LUMA Cinemas</span>
      </h2>

      {/* Feature cards */}
      <Row className="g-3 justify-content-center mb-5">
        {features.map((item) => (
          <Col key={item.title} xs={12} sm={6} md={4} lg>
            <div className="luma-card h-100 text-center p-4 rounded-3">
              <div
                className={`luma-icon d-inline-flex align-items-center justify-content-center mb-3 fw-bold ${
                  item.icon === '4K' ? 'luma-icon-4k' : ''
                }`}
              >
                {item.icon}
              </div>
              <h5 className="luma-card-title fw-bold">{item.title}</h5>
              <p className="mb-0 small text-white-50">{item.text}</p>
            </div>
          </Col>
        ))}
      </Row>

      {/* Our Promise */}
      <div className="luma-promise rounded-4 p-4 p-md-5">
        <Row className="align-items-center g-4">
          <Col md={8}>
            <h3 className="luma-gold fw-bold mb-3">Our Promise</h3>
            <p className="mb-3">
              At LUMA Cinemas, every visit is an opportunity to experience the
              magic of movies.
            </p>
            <h5 className="fw-bold mb-0">
              Come for the movies.{' '}
              <span className="luma-gold">Stay for the experience.</span>
            </h5>
          </Col>

          <Col md={4} className="text-center">
            {/* Replace with your logo: <img src="/luma-logo.png" alt="LUMA Cinemas" className="img-fluid" /> */}
            <div className="luma-logo d-inline-flex flex-column align-items-center justify-content-center rounded-circle">
              <span className="luma-logo-title fw-bold">LUMA</span>
              <span className="luma-logo-sub">CINEMAS</span>
            </div>
            <p className="luma-tagline mt-3 mb-0 small">Where Stories Come Alive</p>
          </Col>
        </Row>
      </div>
    </Container>
  )
}

export default WhyChooseLuma
