import React from 'react';
import { Container, Row, Col, Button, Navbar, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './DineinTheater.css';
import PageBanner from '../PageBanner';

const DineinTheater = () => {
  return (

    <>
        <PageBanner
        title="Dine-in Theater" 
        subtitle="Luxury Cinema. Exceptional Dining"
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2FGG6Vat9i91vhD9cpR8jdlxhteNKx_5Vy0vFvg5V7A&s=10"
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
      <main className="flex-grow-1">
        {/* 1. Full-Width Curved-Bottom Hero Banner */}
        <section className="curved-hero-wrapper mb-5">
          <div className="curved-hero-box">
            <img
              src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1500&q=80"
              alt="LUMA Dine-In Luxury Theater"
              className="curved-hero-img"
            />
            <div className="curved-hero-overlay d-flex flex-column justify-content-center align-items-center text-center px-3">
              <h1 className="luma-heading display-4 mb-2">DINE-IN THEATER</h1>
              <p className="lead text-white mb-0">
                Gourmet Dining Meets Big Screen Magic.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Three-Column Menu Showcase Cards */}
        <Container id="dine-menu" className="my-5 py-2" style={{ maxWidth: '1100px' }}>
          <Row className="g-4">
            {/* Card 1: Artisan Entrees */}
            <Col md={4}>
              <Card className="menu-showcase-card h-100 text-center p-3">
                <div className="menu-img-wrapper rounded-3 overflow-hidden mb-3">
                  <Card.Img
                    variant="top"
                    src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80"
                    alt="Artisan Gourmet Burger and Fries"
                    className="menu-card-img"
                  />
                </div>
                <Card.Body className="px-2 pb-2">
                  <Card.Title as="h2" className="luma-heading h5 mb-2">
                    ARTISAN ENTREES
                  </Card.Title>
                  <Card.Text className="text-light-muted small mb-0">
                    Gourmet classics and globally-inspired mains.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            {/* Card 2: Craft Cocktails */}
            <Col md={4}>
              <Card className="menu-showcase-card h-100 text-center p-3">
                <div className="menu-img-wrapper rounded-3 overflow-hidden mb-3">
                  <Card.Img
                    variant="top"
                    src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=700&q=80"
                    alt="Craft Cocktails and Mocktails"
                    className="menu-card-img"
                  />
                </div>
                <Card.Body className="px-2 pb-2">
                  <Card.Title as="h2" className="luma-heading h5 mb-2">
                    CRAFT COCKTAILS
                  </Card.Title>
                  <Card.Text className="text-light-muted small mb-0">
                    Expertly mixed spirits and curated wines.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            {/* Card 3: Sweet Indulgence */}
            <Col md={4}>
              <Card className="menu-showcase-card h-100 text-center p-3">
                <div className="menu-img-wrapper rounded-3 overflow-hidden mb-3">
                  <Card.Img
                    variant="top"
                    src="https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=700&q=80"
                    alt="Artisanal Chocolate Lava Dessert"
                    className="menu-card-img"
                  />
                </div>
                <Card.Body className="px-2 pb-2">
                  <Card.Title as="h2" className="luma-heading h5 mb-2">
                    SWEET INDULGENCE
                  </Card.Title>
                  <Card.Text className="text-light-muted small mb-0">
                    Artisanal desserts for a perfect finale.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>

        {/* 3. Seamless At-Seat Service Split Panel */}
        <Container className="my-5 pb-4" style={{ maxWidth: '1100px' }}>
          <div className="at-seat-card overflow-hidden">
            <Row className="g-0 align-items-stretch">
              <Col md={6}>
                <img
                  src="https://images.unsplash.com/photo-1595769816263-9b910be24d5f?auto=format&fit=crop&w=800&q=80"
                  alt="Luxury Cinema Armrest Service Button"
                  className="at-seat-img w-100 h-100"
                />
              </Col>
              <Col
                md={6}
                className="d-flex flex-column justify-content-center align-items-start p-4 p-md-5 at-seat-content"
              >
                <h2 className="luma-heading h2 mb-3">
                  SEAMLESS AT-SEAT SERVICE
                </h2>
                <p className="text-light-muted mb-4">
                  Order gourmet meals and drinks anytime during the show,
                  directly from your recliner, without missing a single moment
                  of the movie magic.
                </p>
                <Button
                  href="#dine-menu"
                  className="btn-luma-pill px-4 py-2"
                >
                  Explore Menu
                </Button>
              </Col>
            </Row>
          </div>
        </Container>
      </main>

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
    </>
  );
};

export default DineinTheater;