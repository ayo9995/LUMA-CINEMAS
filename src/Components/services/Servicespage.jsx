import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import PageBanner from "../PageBanner";
import "./Services.css";

const services = [
  { title: "Online booking", text: "Choose your film, time and seats, then show the e-ticket on your phone at the door." },
  { title: "Premium seating", text: "Wide recliners with extra legroom and a call button for table service." },
  { title: "Food and drinks", text: "Popcorn, hot meals, soft drinks and combos. Order ahead and skip the queue." },
  { title: "Private hire", text: "Rent a screen for birthdays, team nights and premieres, with a host if you want one." },
  { title: "Gift cards", text: "Send a digital or printed card for any amount from [YOUR MINIMUM]." },
  { title: "Accessibility", text: "Wheelchair spaces, hearing loops and subtitled screenings. Staff will help you to your seat." },
  { title: "Family and kids", text: "Family showings, booster seats and party packages for children." },
  { title: "Parking and access", text: "On-site parking with step-free entry. Directions and drop-off point on the contact page." },
];

const steps = [
  { title: "1. Book", text: "Select a film and seats online or at the box office." },
  { title: "2. Add extras", text: "Pre-order food and drinks, or add a gift card." },
  { title: "3. Arrive", text: "Scan your e-ticket, collect your order and head to your screen." },
];

const faqs = [
  { q: "Can I change my booking?", a: "Yes. Open your e-ticket and choose a new showtime, subject to availability." },
  { q: "Can I bring my own food?", a: "Outside food is not allowed inside the screens. Our snack bar has options for most diets." },
  { q: "How do I request an accessible seat?", a: "Choose a wheelchair space when you pick seats, or call us and we will set it up." },
];

function ServicesHero() {
  return (
    <section className="sv-hero">
      <Container className="sv-narrow">
        <h1 className="sv-hero-title">Everything that makes your night at the cinema easy.</h1>
        <p className="sv-muted sv-lead mb-4">
          From booking your seat to the last bite of popcorn, here is what LUMA offers before, during and after the film.
        </p>
        <div className="d-flex flex-wrap gap-3">
          <Button className="btn-gold" variant="warning" href="/book-now">
            Book tickets
          </Button>
          <Button className="btn-outline-gold" variant="outline-warning" href="#services">
            Browse services
          </Button>
        </div>
      </Container>
    </section>
  );
}

function OurServices() {
  return (
    <section className="sv-section" id="services">
      <Container>
        <h2 className="sv-heading">Our services</h2>
        <p className="sv-muted mb-4">Pick what you need and we will have it ready when you arrive.</p>
        <Row className="g-4">
          {services.map((s) => (
            <Col key={s.title} xs={12} sm={6} lg={3}>
              <Card className="sv-card h-100">
                <Card.Body>
                  <Card.Title as="h3" className="fs-5">{s.title}</Card.Title>
                  <Card.Text className="sv-muted">{s.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function HowAVisitWorks() {
  return (
    <section className="sv-steps">
      <Container className="sv-narrow">
        <h2 className="sv-heading mb-4">How a visit works</h2>
        <Row className="g-4">
          {steps.map((s) => (
            <Col key={s.title} xs={12} md={4}>
              <h3 className="sv-gold fs-5">{s.title}</h3>
              <p className="sv-muted mb-0">{s.text}</p>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function CommonQuestions() {
  return (
    <section className="sv-section">
      <Container className="sv-faq">
        <h2 className="sv-heading mb-4">Common questions</h2>
        {faqs.map((f) => (
          <div key={f.q} className="sv-faq-item">
            <h3 className="fs-6 mb-1">{f.q}</h3>
            <p className="sv-muted mb-0">{f.a}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}

function NotSureCta() {
  return (
    <section className="sv-cta">
      <Container>
        <h2 className="sv-heading sv-cta-title">Not sure which service fits?</h2>
        <p className="mb-4">
          Tell us what you are planning and our team will reply within [YOUR RESPONSE TIME].
        </p>
        <Button variant="dark" className="sv-cta-btn" href="/contact">
          Contact us
        </Button>
      </Container>
    </section>
  );
}

const Servicespage = () => {
  return (
<>
    
        <PageBanner
        title="Services" 
        subtitle="Experience Excellence in Every Service We Offer"
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7vFqWly-LxEYGlfFzMoHBcxGmkO6JwFIBOnmoGX_tyA&s=10"
        />

    <div className="sv-page">
      <ServicesHero />
      <OurServices />
      <HowAVisitWorks />
      <CommonQuestions />
      <NotSureCta />
    </div>
    </>
  );
};

export default Servicespage;
