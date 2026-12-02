import React from "react";
import { Container, Row, Col, Card, Button, Form, InputGroup, Accordion } from "react-bootstrap";
import "./HelpCenter.css";
import PageBanner from "../PageBanner";

const quickLinks = ["Refund a ticket", "Change my showtime", "Reset password", "Use a gift card", "Wheelchair seating"];

const topics = [
  { icon: "bi-ticket-perforated", title: "Tickets and booking", text: "Book, change or cancel seats and get refunds." },
  { icon: "bi-display", title: "Showtimes and screens", text: "IMAX, Dolby Cinema, ratings and seat maps." },
  { icon: "bi-cup-straw", title: "Food and drinks", text: "Snack bundles, allergens and pre-ordering." },
  { icon: "bi-gift", title: "Gift cards and offers", text: "Redeem cards, promo codes and member deals." },
  { icon: "bi-person-circle", title: "Account and payments", text: "Sign in, update details and manage cards." },
  { icon: "bi-universal-access", title: "Accessibility", text: "Wheelchair spaces, captions and audio description." },
];

const faqs = [
  { q: "How do I get a refund for my ticket?", a: "Open Account, choose My bookings, select the booking and tap Cancel. Refund timing depends on your payment method. [YOUR REFUND POLICY]" },
  { q: "Can I change my showtime after booking?", a: "Yes, from My bookings, up to [YOUR CUTOFF TIME] before the film starts, subject to seat availability." },
  { q: "How do I use a gift card or promo code?", a: "Enter the code at checkout in the Gift card or promo field, then confirm the new total before you pay." },
  { q: "Do you have wheelchair spaces and captioned screenings?", a: "Every LUMA screen has wheelchair spaces with companion seats. Captioned and audio-described showings are marked on the showtimes page." },
  { q: "Can I bring my own food and drinks?", a: "Please buy food and drinks at our counters. Pre-order from the booking page to skip the queue." },
];

const contacts = [
  { icon: "bi-chat-dots", title: "Live chat", text: "Fastest way to get an answer.", button: "Start chat", href: "https://web.whatsapp.com/  "  },
  { icon: "bi-telephone", title: "Call us", text: "Speak to a person.", detail: "07045650572" },
  { icon: "bi-envelope", title: "Email", text: "We reply within one working day.", detail: "aremuayomide463@gmail.com" },
  { icon: "bi-geo-alt", title: "Visit the box office", text: "Open before the first show.", button: "Find your cinema", href: "#" },
];

function HelpHero() {
  return (
    <section className="hc-hero">
      <Container>
        <h1 className="hc-title">How can we help?</h1>
        <p className="hc-muted mx-auto mb-4" style={{ maxWidth: 560 }}>
          Find quick answers about tickets, screens, snacks and your account, or talk to our team.
        </p>
        <Form className="hc-search mx-auto" onSubmit={(e) => e.preventDefault()}>
          <InputGroup size="lg">
            <Form.Control type="text" placeholder="Search, for example: refund a ticket" aria-label="Search help articles" />
            <Button type="submit" className="hc-btn">Search</Button>
          </InputGroup>
        </Form>
        <div className="hc-chips">
          {quickLinks.map((l) => (
            <a key={l} href="#" className="hc-chip">{l}</a>
          ))}
        </div>
      </Container>
    </section>
  );
}

function BrowseTopics() {
  return (
    <section className="hc-section">
      <Container>
        <h2 className="hc-heading">Browse by topic</h2>
        <p className="hc-muted mb-4">Pick a category to see step-by-step guides.</p>
        <Row className="g-3">
          {topics.map((t) => (
            <Col key={t.title} xs={12} md={6} lg={4}>
              <Card as="a" href="#" className="hc-card h-100">
                <Card.Body>
                  <i className={`bi ${t.icon} hc-icon`}></i>
                  <Card.Title className="hc-card-title mt-3">{t.title}</Card.Title>
                  <Card.Text className="hc-muted">{t.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function PopularQuestions() {
  return (
    <section className="hc-section hc-alt">
      <Container>
        <h2 className="hc-heading">Popular questions</h2>
        <p className="hc-muted mb-4">The answers our guests look for most.</p>
        <Accordion defaultActiveKey="0" className="hc-accordion">
          {faqs.map((f, i) => (
            <Accordion.Item eventKey={String(i)} key={f.q}>
              <Accordion.Header>{f.q}</Accordion.Header>
              <Accordion.Body>{f.a}</Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}

function ContactOptions() {
  return (
    <section className="hc-section">
      <Container>
        <h2 className="hc-heading">Still need help?</h2>
        <p className="hc-muted mb-4">Our team is here every day. [YOUR SUPPORT HOURS]</p>
        <Row className="g-3">
          {contacts.map((c) => (
            <Col key={c.title} xs={12} md={6} lg={3}>
              <Card className="hc-card h-100">
                <Card.Body>
                  <i className={`bi ${c.icon} hc-icon`}></i>
                  <Card.Title className="hc-card-title mt-3">{c.title}</Card.Title>
                  <Card.Text className="hc-muted">{c.text}</Card.Text>
                  {c.detail && <div className="hc-gold fw-semibold">{c.detail}</div>}
                  {c.button && (
                    <Button variant="outline-gold" className="hc-btn-outline" href={c.href}>
                      {c.button}
                    </Button>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function LostSomething() {
  return (
    <section className="hc-cta">
      <Container>
        <h2 className="hc-heading">Lost something at the cinema?</h2>
        <p className="hc-muted mb-4">Tell us what you lost and where you sat.</p>
        <Button className="hc-btn" href="/lost-and-found">Report lost item</Button>
      </Container>
    </section>
  );
}

const HelpCenterpage = () => {
  return (
<>
     <PageBanner
        title="Help Center" 
        subtitle="We're here to help you find answers and resolve any issues quickly."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyD74NrT-kmlRWNrIrCGEBmlY9htwqB1mdVE2qC_B06w&s=10"
        />
        
    
  
    <div className="hc-page">
      <HelpHero />
      <BrowseTopics />
      <PopularQuestions />
      <ContactOptions />
      <LostSomething />
    </div>
    </>
  );
};

export default HelpCenterpage;
