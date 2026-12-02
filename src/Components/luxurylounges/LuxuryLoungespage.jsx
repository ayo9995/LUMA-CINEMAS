import React from 'react';
import { Container, Row, Col, Button, Navbar, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './LuxuryLoungespage'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import PageBanner from '../PageBanner';


const LuxuryLoungespage = () => {
  return (
     <div>

        <PageBanner
        title="Luxury&Lounges" 
        subtitle="Where Luxury Meets Elegance."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTPr9HehkrS1jjB_jjmAfBAvQrJC6n1tnGYz7HsAJ1Mw&s=10"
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
      <Container className="my-4 flex-grow-1" style={{ maxWidth: '1100px' }}>
        {/* Hero Image Section */}
        <div className="hero-wrapper text-center mb-5">
          <div className="hero-img-container rounded-3 overflow-hidden mb-4">
            <img
              src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1400&q=80"
              alt="LUMA Luxury Cinema Lounges"
              className="img-fluid w-100 hero-img"
            />
          </div>
          <h1 className="luma-heading display-4 mb-2">LUXURY LOUNGES</h1>
          <p className="lead text-light-muted">Experience Ultimate Comfort.</p>
        </div>

        {/* Two-Column Feature Cards */}
        <Row className="g-4 g-md-5 mt-3 mb-5">
          {/* Card 1: In-Seat Dining */}
          <Col md={6}>
            <Card className="bg-transparent border-0 text-center h-100 luma-feature-card">
              <div className="feature-img-container rounded-3 overflow-hidden mb-4">
                <Card.Img
                  variant="top"
                  src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
                  alt="In-Seat Gourmet Dining"
                  className="feature-img"
                />
              </div>
              <Card.Body className="px-2">
                <Card.Title as="h2" className="luma-heading h3 mb-3 text-white">
                  IN-SEAT DINING
                </Card.Title>
                <Card.Text className="text-white px-md-3">
                  Savor Chef-prepared gourmet meals, snacks, and signature drinks
                  delivered directly to your recliner.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          {/* Card 2: Private Suites */}
          <Col md={6}>
            <Card className="bg-transparent border-0 text-center h-100 luma-feature-card">
              <div className="feature-img-container rounded-3 overflow-hidden mb-4">
                <Card.Img
                  variant="top"
                  src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80"
                  alt="Private VIP Lounge Suites"
                  className="feature-img"
                />
              </div>
              <Card.Body className="px-2">
                <Card.Title as="h2" className="luma-heading h3 mb-3 text-white">
                  PRIVATE SUITES
                </Card.Title>
                <Card.Text className="text-white  px-md-3">
                  Host private events or enjoy ultimate seclusion with dedicated
                  service and an intimate VIP bar.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Minimal Footer */}
      <footer className="luma-footer py-4 text-center border-top border-dark mt-auto">
        <Container>
          <div className="d-flex justify-content-center gap-3 mb-3">
            <a href="#instagram" className="social-icon" aria-label="Instagram">
              <i className="bi bi-instagram"></i>
            </a>
            <a href="#facebook" className="social-icon" aria-label="Facebook">
              <i className="bi bi-facebook"></i>
            </a>
            <a href="#twitter" className="social-icon" aria-label="Twitter">
              <i className="bi bi-twitter-x"></i>
            </a>
            <a href="#youtube" className="social-icon" aria-label="YouTube">
              <i className="bi bi-youtube"></i>
            </a>
          </div>
          <p className="small text-secondary mb-0">
            &copy; {new Date().getFullYear()} LUMA Cinemas. All Rights Reserved.
          </p>
        </Container>
      </footer>
    </div>
    </div>
  );
};

export default LuxuryLoungespage;