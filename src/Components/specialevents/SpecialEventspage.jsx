import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

import "./SpecialEvents.css";
import PageBanner from "../PageBanner";

const types = [
  { icon: "bi-film", title: "Premieres", text: "Red carpet openings and cast Q&As." },
  { icon: "bi-lock", title: "Private screenings", text: "Your film, your guests, your screen." },
  { icon: "bi-balloon", title: "Birthday parties", text: "Cinema parties with snack bundles." },
  { icon: "bi-briefcase", title: "Corporate events", text: "Launches, team nights, and presentations." },
];

const events = [
  { day: "14", month: "DEC", title: "Grand film festival opening night", info: "7:00 PM, Screen 1, live panel and awards" },
  { day: "20", month: "DEC", title: "Classic movie night", info: "6:30 PM, Screen 2, retro snack menu" },
  { day: "31", month: "DEC", title: "New Year's Eve countdown screening", info: "9:00 PM, all screens, midnight toast" },
];

const packages = [
  { name: "Silver", text: "Up to 20 guests, one screen, standard snacks." },
  { name: "Gold", text: "Up to 50 guests, premium seating, drinks, and a host.", featured: true },
  { name: "Platinum", text: "Full venue, catering, decor, and a custom trailer." },
];

function SpecialEventsHero() {
  return (
    <>
      <PageBanner
        title="Special Events"
        subtitle="Unforgettable Moments, Extraordinary Experiences"
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA9E1Wo-FdAqCwhbsEDCWLDR9NTTw3iX7nVIuraQ1u4g&s=10"
      />

      <section className="se-section se-hero">
        <Container>
          <p className="se-label">Moments worth celebrating</p>
          <h1 className="se-title">Special events at LUMA</h1>
          <p className="se-muted mx-auto mb-4" style={{ maxWidth: 480 }}>
            Premieres, private screenings, festivals, and celebrations on the big screen.
          </p>
          <Button variant="outline-gold" className="btn-outline-gold" href="#upcoming">
            Explore events
          </Button>
        </Container>
      </section>
    </>
  );
}

function EventTypes() {
  return (
    <section className="se-section">
      <Container>
        <p className="se-label">Event types</p>
        <Row className="g-3">
          {types.map((t) => (
            <Col key={t.title} xs={12} sm={6} lg={3}>
              <Card className="se-card">
                <Card.Body>
                  <i className={`bi ${t.icon} se-icon`}></i>
                  <Card.Title className="mt-2 fs-6">{t.title}</Card.Title>
                  <Card.Text className="se-muted small">{t.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function UpcomingEvents() {
  return (
    <section className="se-section" id="upcoming">
      <Container>
        <p className="se-label">Upcoming events</p>
        {events.map((e) => (
          <Card key={e.title} className="se-card mb-3 h-auto">
            <Card.Body className="d-flex align-items-center gap-3 flex-wrap">
              <div className="se-date">
                <div className="day">{e.day}</div>
                <small className="se-muted">{e.month}</small>
              </div>
              <div className="flex-grow-1">
                <div className="fw-medium">{e.title}</div>
                <small className="se-muted">{e.info}</small>
              </div>
              <Button size="sm" className="btn-outline-gold" variant="outline-gold">
                Get tickets
              </Button>
            </Card.Body>
          </Card>
        ))}
      </Container>
    </section>
  );
}

function EventPackages() {
  return (
    <section className="se-section">
      <Container>
        <p className="se-label">Event packages</p>
        <Row className="g-3">
          {packages.map((p) => (
            <Col key={p.name} xs={12} md={4}>
              <Card className={`se-card ${p.featured ? "se-featured" : ""}`}>
                <Card.Body>
                  <Card.Title className={p.featured ? "text-warning" : ""}>{p.name}</Card.Title>
                  <Card.Text className="se-muted small">{p.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function PlanYourEvent() {
  return (
    <section className="se-cta">
      <Container>
        <h2 className="se-title">Plan your event with LUMA</h2>
        <p className="mb-4">Tell us the occasion and we'll handle the rest.</p>
        <Button variant="dark" href="/book-now">
          Book an event
        </Button>
      </Container>
    </section>
  );
}

const SpecialEventsPage = () => {
  return (
    <div className="se-page">
      <SpecialEventsHero />
      <EventTypes />
      <UpcomingEvents />
      <EventPackages />
      <PlanYourEvent />
    </div>
  );
};

export default SpecialEventsPage;
