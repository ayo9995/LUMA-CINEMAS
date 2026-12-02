import React, { useState } from "react";
import { Container, Row, Col, Button, Card, Accordion } from "react-bootstrap";
import "./GiftCards.css";
import PageBanner from "../PageBanner";

/* ---------- 1. Hero ---------- */
function GiftCardsHero() {
  return (
<>
    <PageBanner
        title="Gift Cards" 
        subtitle="Make Every Moment Special"
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7hkvW5NBGvEZIBKusjiwxtk8Rtb6ZXI9a09epGzWoHQ&s=10"
        /> 

    <section className="gc-section text-center">
      <Container>
        <p className="gc-eyebrow mb-2">The gift of cinema</p>
        <h1 className="gc-title mb-3">Give them a night to remember</h1>
        <p className="gc-muted mx-auto mb-4" style={{ maxWidth: 520 }}>
          LUMA gift cards cover tickets, premium seats, snacks, and special
          events. Send one instantly or wrap a physical card.
        </p>
        <Button className="gc-btn-gold me-2">Buy a gift card</Button>
        <Button className="gc-btn-outline">Check balance</Button>
      </Container>
    </section>
    </>
  );
}

/* ---------- 2. Choose a design ---------- */
const designs = [
  {
    id: "classic",
    name: "Classic gold",
    text: "Our signature card. Valid on all screens.",
    price: "From $25",
    previewClass: "",
    icon: null,
  },
  {
    id: "movie",
    name: "Movie night",
    text: "Two tickets plus popcorn and drinks.",
    price: "$60 bundle",
    previewClass: "gc-preview-solid",
    icon: "bi-film",
  },
  {
    id: "vip",
    name: "VIP experience",
    text: "Premium recliners and priority entry.",
    price: "$120 bundle",
    previewClass: "gc-preview-dashed",
    icon: "bi-stars",
  },
];

const amounts = ["$25", "$50", "$100", "$200", "Custom amount"];

function ChooseDesign() {
  const [selected, setSelected] = useState("classic");
  const [amount, setAmount] = useState("$50");

  return (
    <section className="gc-section">
      <Container>
        <div className="text-center mb-4">
          <p className="gc-eyebrow mb-1">Choose a design</p>
          <h2 className="gc-title">Pick the perfect card</h2>
        </div>

        <Row className="g-3">
          {designs.map((d) => (
            <Col md={4} key={d.id}>
              <Card
                className={`gc-card ${selected === d.id ? "gc-card-active" : ""}`}
                role="button"
                onClick={() => setSelected(d.id)}
              >
                <Card.Body>
                  <div className={`gc-preview mb-3 ${d.previewClass}`}>
                    {d.icon ? <i className={`bi ${d.icon}`}></i> : "LUMA"}
                  </div>
                  <Card.Title className="fs-6">{d.name}</Card.Title>
                  <Card.Text className="gc-muted small">{d.text}</Card.Text>
                  <span className="gc-gold fw-medium">{d.price}</span>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
          {amounts.map((a) => (
            <Button
              key={a}
              size="sm"
              className={`gc-amount ${amount === a ? "gc-amount-active" : ""}`}
              onClick={() => setAmount(a)}
            >
              {a}
            </Button>
          ))}
        </div>

        <div className="text-center mt-4">
          <Button className="gc-btn-gold">Add to cart</Button>
        </div>
      </Container>
    </section>
  );
}

/* ---------- 3. How it works ---------- */
const steps = [
  { icon: "bi-gift", title: "Choose", text: "Pick a design and amount" },
  { icon: "bi-pencil", title: "Personalize", text: "Add a message" },
  { icon: "bi-send", title: "Send", text: "By email or in print" },
  { icon: "bi-ticket-perforated", title: "Redeem", text: "Online or at the box office" },
];

function HowItWorks() {
  return (
    <section className="gc-section">
      <Container>
        <h2 className="gc-title text-center mb-4">How it works</h2>
        <Row className="g-4 text-center">
          {steps.map((s) => (
            <Col xs={6} md={3} key={s.title}>
              <i className={`bi ${s.icon} gc-icon`}></i>
              <h3 className="fs-6 mt-2 mb-1">{s.title}</h3>
              <p className="gc-muted small mb-0">{s.text}</p>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

/* ---------- 4. Occasions ---------- */
const occasions = [
  { icon: "bi-balloon", label: "Birthdays" },
  { icon: "bi-heart", label: "Date nights" },
  { icon: "bi-people", label: "Family time" },
  { icon: "bi-star", label: "Special events" },
];

function Occasions() {
  return (
    <section className="gc-section">
      <Container>
        <h2 className="gc-title text-center mb-4">Perfect for every occasion</h2>
        <Row className="g-3">
          {occasions.map((o) => (
            <Col xs={6} md={3} key={o.label}>
              <div className="gc-occasion">
                <i className={`bi ${o.icon} gc-icon fs-4`}></i>
                <p className="mb-0 mt-1 small">{o.label}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

/* ---------- 5. Corporate gifting ---------- */
function CorporateGifting() {
  return (
    <section className="gc-section">
      <Container>
        <Row className="align-items-center g-3">
          <Col md={8}>
            <p className="gc-eyebrow mb-1">Corporate gifting</p>
            <h2 className="gc-title fs-4">Reward your team or clients</h2>
            <p className="gc-muted mb-0">
              Order in bulk with custom branding, volume pricing, and a
              dedicated account contact.
            </p>
          </Col>
          <Col md={4} className="text-md-end">
            <Button className="gc-btn-outline">Request a quote</Button>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

/* ---------- 6. FAQ ---------- */
const faqs = [
  { q: "Do gift cards expire?", a: "No. Cards stay valid for 3 years from purchase." },
  { q: "Can I use it for snacks?", a: "Yes, at all LUMA concession stands." },
  { q: "How do I check my balance?", a: "Enter the card number on this page." },
  { q: "Can I reload a card?", a: "Yes, add funds anytime online." },
];

function GiftCardFAQ() {
  return (
    <section className="gc-section">
      <Container style={{ maxWidth: 760 }}>
        <h2 className="gc-title text-center mb-4">Good to know</h2>
        <Accordion flush className="gc-faq">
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

/* ---------- Page ---------- */
export default function GiftCards() {
  return (
    <div className="gc-page">
      <GiftCardsHero />
      <ChooseDesign />
      <HowItWorks />
      <Occasions />
      <CorporateGifting />
      <GiftCardFAQ />
    </div>
  );
}
