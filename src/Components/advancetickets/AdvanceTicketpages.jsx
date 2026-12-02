import React from 'react';
import { Container, Row, Col, Button, Navbar } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './AdvanceTickets.css';
import PageBanner from '../PageBanner';

const AdvanceTickets = () => {
  return (
<>
      <PageBanner
        title="Advance Tickets" 
        subtitle="Don't wait until showtime. Book ahead!"
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbE3uSPZd9C-pgOK2L-KeBTe4QNOLzNFL90cA3L2plSQ&s=10"
        />
        
    <div className="luma-page bg-black text-white min-vh-100 d-flex flex-column">
      {/* Header / Navbar */}
      <Navbar variant="dark" className="py-4 px-3 px-md-5">
        <Container fluid>
          <Navbar.Brand as={Link} to="/" className="luma-brand">
            <span className="luma-logo-main">LUMA</span>
            <span className="luma-logo-sub">CINEMAS</span>
          </Navbar.Brand>
          <Button as={Link} to="/booking" className="btn-luma-gold px-4 py-2">
            Book Now
          </Button>
        </Container>
      </Navbar>

      {/* Main Content */}
      <Container className="my-3 flex-grow-1" style={{ maxWidth: '1100px' }}>
        {/* 1. Angled Diagonal Hero Banner */}
        <section className="diagonal-hero-wrapper mb-5">
          <div className="diagonal-hero-box">
            <img
              src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1400&q=80"
              alt="VIP Auditorium Seating"
              className="diagonal-hero-img"
            />
            <div className="diagonal-hero-overlay d-flex flex-column justify-content-center align-items-center text-center px-3">
              <h1 className="luma-heading display-4 mb-2">ADVANCE TICKETS</h1>
              <p className="lead text-white mb-0">
                Reserve Your Premier Seats Early.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Three Circular Gold-Bordered Badges */}
        <section className="my-5 py-3">
          <Row className="g-4 justify-content-center text-center">
            {/* Badge 1: Early Access */}
            <Col xs={12} md={4}>
              <div className="circle-badge-wrapper mx-auto mb-3">
                <img
                  src="https://images.unsplash.com/photo-1585647347483-22b66260dfff?auto=format&fit=crop&w=600&q=80"
                  alt="Early Access VIP Tickets"
                  className="circle-badge-img"
                />
              </div>
              <h2 className="badge-label h5 mb-0">EARLY ACCESS</h2>
            </Col>

            {/* Badge 2: Seat Selection */}
            <Col xs={12} md={4}>
              <div className="circle-badge-wrapper mx-auto mb-3">
                <img
                  src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80"
                  alt="Premier Seat Selection"
                  className="circle-badge-img"
                />
              </div>
              <h2 className="badge-label h5 mb-0">SEAT SELECTION</h2>
            </Col>

            {/* Badge 3: Instant Mobile Pass */}
            <Col xs={12} md={4}>
              <div className="circle-badge-wrapper mx-auto mb-3">
                <img
                  src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80"
                  alt="Instant Mobile Pass QR"
                  className="circle-badge-img"
                />
              </div>
              <h2 className="badge-label h5 mb-0">INSTANT MOBILE PASS</h2>
            </Col>
          </Row>
        </section>

        {/* 3. Asymmetric Pill-Shaped VIP Perks Banner */}
        <section className="my-5">
          <div className="vip-pill-card overflow-hidden">
            <Row className="g-0 align-items-stretch">
              <Col md={6}>
                <img
                  src="https://images.unsplash.com/photo-1585647347384-2593bc35786b?auto=format&fit=crop&w=800&q=80"
                  alt="Luxury Cinema Refreshments"
                  className="vip-pill-img w-100 h-100"
                />
              </Col>
              <Col
                md={6}
                className="d-flex flex-column justify-content-center p-4 p-md-5 vip-pill-content"
              >
                <h2 className="luma-heading h2 mb-4">
                  VIP PERKS &amp; FLEXIBILITY
                </h2>
                <ul className="vip-perks-list list-unstyled mb-0">
                  <li className="mb-2">
                    <span className="gold-bullet me-2">&bull;</span> Free Date
                    Changes
                  </li>
                  <li className="mb-2">
                    <span className="gold-bullet me-2">&bull;</span> Priority
                    Lounge Entry
                  </li>
                  <li>
                    <span className="gold-bullet me-2">&bull;</span>{' '}
                    Complimentary Snacks
                  </li>
                </ul>
              </Col>
            </Row>
          </div>
        </section>

        {/* 4. Gold-Outlined CTA Strip */}
        <section className="my-5">
          <div className="cta-strip-box d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 px-4 px-md-5 py-4">
            <h2 className="luma-heading h3 mb-0 text-center text-md-start">
              UPCOMING PREMIERES
            </h2>
            <Button
              as={Link}
              to="/showtimes"
              className="btn-luma-pill px-4 py-2"
            >
              Explore Showtimes
            </Button>
          </div>
        </section>
      </Container>

      {/* Minimal Footer */}
      <footer className="luma-footer py-4 text-center border-top border-dark mt-auto">
        
      </footer>
    </div>
    </>
  );
};

export default AdvanceTickets;