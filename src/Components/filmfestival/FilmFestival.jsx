import React from 'react';
import { Container, Row, Col, Button, Navbar } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './FilmFestival.css';
import PageBanner from '../PageBanner';

const festivalHighlights = [
  {
    title: 'PREMIERE SCREENINGS',
    subtitle: 'World & regional debuts',
    alt: 'Premiere Screening Auditorium',
    img: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'DIRECTOR Q&AS',
    subtitle: 'Live filmmaker panels',
    alt: 'Filmmakers Speaking on Stage',
    img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'EXCLUSIVE GALAS',
    subtitle: 'VIP red carpet evenings',
    alt: 'Guests Celebrating at Gala Lounge',
    img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=700&q=80',
  },
];

const featuredSchedule = [
  {
    day: 'DAY 1',
    event: 'OPENING NIGHT GALA',
    detail: 'Red Carpet Arrival, Feature Premiere & Reception',
  },
  {
    day: 'DAY 3',
    event: 'INDEPENDENT SHOWCASE',
    detail: 'Curated Shorts, International Features & Director Talkbacks',
  },
  {
    day: 'DAY 5',
    event: 'AWARDS CEREMONY',
    detail: 'Jury Honors, Audience Choice & Closing Night Screening',
  },
];

const FilmFestival = () => {
  return (

     <>
        <PageBanner
        title="Film Festival" 
        subtitle="Where Stories Come to Life."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRI_4MKt05AOC_NnjOdvQtE83nAmZ4Yj4NRyPWYHt84vg&s=10"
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
        {/* 1. Arched Cathedral Hero Banner */}
        <section className="festival-hero-wrapper mb-4">
          <div className="festival-hero-arch">
            <img
              src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1400&q=80"
              alt="Red Carpet Cinema Premiere"
              className="festival-hero-img"
            />
            <div className="festival-hero-overlay d-flex flex-column justify-content-center align-items-center text-center px-3">
              <h1 className="luma-heading display-4 mb-2">FILM FESTIVAL</h1>
              <p className="lead text-white mb-0">
                Celebrating Visionary Cinema.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Introductory Overview */}
        <section className="text-center mx-auto mb-5" style={{ maxWidth: '820px' }}>
          <p className="festival-intro mb-0">
            Join us for a week-long celebration of international cinema,
            independent films, and visionary storytelling. Experience exclusive
            premieres, engaging panels, and unforgettable VIP events.
          </p>
        </section>

        {/* 3. Three Hexagonal Gold-Bordered Badges */}
        <section className="my-5 py-2">
          <Row className="g-4 justify-content-center text-center">
            {festivalHighlights.map((item) => (
              <Col xs={12} md={4} key={item.title}>
                <div className="hex-badge-outer mx-auto mb-3">
                  <div className="hex-badge-inner">
                    <img
                      src={item.img}
                      alt={item.alt}
                      className="hex-badge-img"
                    />
                  </div>
                </div>
                <div className="hex-title-pill d-inline-block px-3 py-1 mb-2">
                  <h2 className="h6 mb-0 fw-semibold">{item.title}</h2>
                </div>
                <p className="hex-subtitle mb-0">{item.subtitle}</p>
              </Col>
            ))}
          </Row>
        </section>

        {/* 4. Featured Schedule Section */}
        <section className="my-5">
          <div className="festival-schedule-box p-4 p-md-5">
            <h2 className="luma-heading h3 text-center mb-4">
              FEATURED SCHEDULE
            </h2>
            <div className="d-flex flex-column gap-3">
              {featuredSchedule.map((item) => (
                <div
                  key={item.day}
                  className="schedule-row d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2 pb-3"
                >
                  <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-2 gap-sm-3">
                    <span className="schedule-day-badge px-3 py-1">
                      {item.day}
                    </span>
                    <h3 className="schedule-event-title h6 mb-0">
                      {item.event}
                    </h3>
                  </div>
                  <p className="schedule-detail small mb-0 text-md-end">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Arched-Left Festival Passes Banner */}
        <section className="my-5">
          <div className="festival-passes-card overflow-hidden">
            <Row className="g-0 align-items-stretch">
              <Col md={6}>
                <img
                  src="https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80"
                  alt="Film Festival Award and Cinema Reel"
                  className="festival-passes-img w-100 h-100"
                />
              </Col>
              <Col
                md={6}
                className="d-flex flex-column justify-content-center p-4 p-md-5 festival-passes-content"
              >
                <h2 className="luma-heading h2 mb-4">
                  FESTIVAL
                  <br />
                  PASSES
                </h2>
                <ul className="festival-perks-list list-unstyled mb-0">
                  <li className="mb-2">
                    <span className="gold-bullet me-2">&bull;</span> All-Access
                    Screening Entry
                  </li>
                  <li className="mb-2">
                    <span className="gold-bullet me-2">&bull;</span> VIP Red
                    Carpet Access
                  </li>
                  <li>
                    <span className="gold-bullet me-2">&bull;</span> Private
                    Afterparty Invites
                  </li>
                </ul>
              </Col>
            </Row>
          </div>
        </section>

        {/* 6. Gold-Outlined Schedule CTA Strip */}
        <section className="my-5">
          <div className="cta-strip-box d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 px-4 px-md-5 py-4">
            <h2 className="luma-heading h3 mb-0 text-center text-md-start">
              FESTIVAL SCHEDULE
            </h2>
            <Button
              as={Link}
              to="/showtimes"
              className="btn-luma-pill px-4 py-2"
            >
              View Lineup
            </Button>
          </div>
        </section>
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
    </>
  );
};

export default FilmFestival;