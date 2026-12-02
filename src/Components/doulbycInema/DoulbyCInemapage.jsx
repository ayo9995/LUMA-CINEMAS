import React from 'react';
import { Container, Row, Col, Button, Navbar } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './DoulbyCInema.css';
import PageBanner from '../PageBanner';

const DoulbyCInemapage = () => {
  return (

    <>
        <PageBanner
        title="Doulby Cinema" 
        subtitle="Feel Every Scene. Hear Every Detail"
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvnPuppidp581yhgOcxphs9HZqfDvo--Za5DbPknmTfg&s=10"
        />
        
        
  
    <div className="luma-page bg-black text-white min-vh-100 d-flex flex-column">
      {/* Header / Navbar */}
      <Navbar variant="dark" className="py-4 px-3 px-md-5 border-bottom border-gold-subtle">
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
        {/* 1. Asymmetric Split Hero Section */}
        <Container className="py-5" style={{ maxWidth: '1100px' }}>
          <Row className="align-items-center g-5">
            <Col md={6} className="text-center text-md-start">
              <h1 className="luma-heading display-3 mb-3">
                DOLBY <br /> CINEMA
              </h1>
              <p className="lead text-light-muted mb-4">
                Sound &amp; Vision Redefined.
              </p>
              <Button
                href="#dolby-features"
                className="btn-luma-outline px-4 py-2"
              >
                Explore Now
              </Button>
            </Col>

            <Col md={6} className="d-flex justify-content-center">
              <div className="arch-frame-wrapper">
                <img
                  src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=900&q=80"
                  alt="LUMA Dolby Cinema Auditorium"
                  className="arch-frame-img"
                />
              </div>
            </Col>
          </Row>
        </Container>

        {/* Gold Chevron Divider */}
        <div className="gold-chevron-divider"></div>

        {/* 2. Alternating Zig-Zag Feature Rows */}
        <Container id="dolby-features" className="py-5" style={{ maxWidth: '1100px' }}>
          {/* Row 1: Image Left, Text Right */}
          <Row className="align-items-center g-4 g-md-5 mb-5 pb-4">
            <Col md={6}>
              <div className="dolby-img-card overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=900&q=80"
                  alt="Dolby Vision Laser Projection"
                  className="img-fluid w-100 dolby-feature-img"
                />
              </div>
            </Col>
            <Col md={6} className="px-md-4">
              <h2 className="luma-heading h2 mb-3">DOLBY VISION</h2>
              <p className="text-light-muted mb-0">
                Experience ultra-vivid colors, deeper blacks, and razor-sharp
                contrast powered by dual laser projection that brings every
                scene to life with breathtaking realism.
              </p>
            </Col>
          </Row>

          {/* Double Gold Chevron Divider */}
          <div className="gold-chevron-divider my-5"></div>

          {/* Row 2: Text Left, Image Right */}
          <Row className="align-items-center g-4 g-md-5 mt-4 flex-column-reverse flex-md-row">
            <Col md={6} className="px-md-4">
              <h2 className="luma-heading h2 mb-3">DOLBY ATMOS</h2>
              <p className="text-light-muted mb-0">
                Surround yourself in breathtaking, multidimensional audio that
                flows all around and above you—placing you directly inside the
                center of every cinematic moment.
              </p>
            </Col>
            <Col md={6}>
              <div className="dolby-img-card overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=900&q=80"
                  alt="Dolby Atmos Surround Sound Array"
                  className="img-fluid w-100 dolby-feature-img"
                />
              </div>
            </Col>
          </Row>
        </Container>

        {/* Gold Chevron Divider */}
        <div className="gold-chevron-divider"></div>

        {/* 3. Golden Waveform CTA Strip */}
        <Container className="py-5 my-3" style={{ maxWidth: '1100px' }}>
          <div className="waveform-cta-wrapper d-flex align-items-center justify-content-center gap-3 gap-md-4">
            <div className="waveform-bars d-none d-sm-flex" aria-hidden="true">
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
            </div>

            <Button
              as={Link}
              to="/booking"
              className="btn-luma-gold px-4 py-3 text-nowrap"
            >
              Book Dolby Experience
            </Button>

            <div className="waveform-bars d-none d-sm-flex" aria-hidden="true">
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
            </div>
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

export default DoulbyCInemapage;