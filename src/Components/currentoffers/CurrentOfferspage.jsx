import { useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./CurrentOffers.css";
import PageBanner from "../PageBanner";

/* ---------- Hero ---------- */
function OffersHero() {
  return (
<>
      <PageBanner
        title="Current Offers" 
        subtitle="Discover exclusive deals and special offers just for you"
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRenuz1H3hPGXn5DPrMNh7y3UrUCWR2vvbqzZ6QQmYZIg&s=10"
        /> 

    <section className="offers-hero">
      <Container>
        <p className="gold small mb-2" style={{ letterSpacing: "3px" }}>CURRENT OFFERS</p>
        <h1>Great seats. Better prices.</h1>
        <p className="muted">
          Save on tickets, snacks, and premium screens with our latest cinema
          deals, updated every month.
        </p>
        <Button className="btn-outline-gold me-2" href="#offers">View all offers</Button>
        <Button className="btn-gold" href="/book-now">Book tickets</Button>
      </Container>
    </section>
    </>
  );
}

/* ---------- Filters ---------- */
const FILTERS = ["All", "Tickets", "Food and drinks", "Groups", "Members"];

function OfferFilters({ active, onChange }) {
  return (
    <section className="py-3 text-center" style={{ borderBottom: "1px solid #3a3220" }}>
      <Container>
        {FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`offer-filter ${active === filter ? "active" : ""}`}
            onClick={() => onChange(filter)}
          >
            {filter}
          </button>
        ))}
      </Container>
    </section>
  );
}

/* ---------- Offer card ---------- */
function OfferCard({ icon, tag, title, text, cta }) {
  return (
    <Card className="offer-card">
      <Card.Body>
        <i className={`bi ${icon} offer-icon`} aria-hidden="true"></i>
        <div className="offer-tag mt-3">{tag}</div>
        <Card.Title className="fs-6 mt-1">{title}</Card.Title>
        <Card.Text className="muted small">{text}</Card.Text>
        <Button variant="link" className="gold p-0 small text-decoration-none">
          {cta}
        </Button>
      </Card.Body>
    </Card>
  );
}

/* ---------- Offers grid ---------- */
const OFFERS = [
  { icon: "bi-ticket-perforated", category: "Tickets", tag: "Tuesdays", title: "Two-for-one Tuesday", text: "Buy one standard ticket and bring a guest free on every Tuesday show.", cta: "Claim offer" },
  { icon: "bi-cup-straw", category: "Food and drinks", tag: "Daily", title: "Movie combo deal", text: "Large popcorn and two drinks at 25% off when you book online.", cta: "Claim offer" },
  { icon: "bi-people", category: "Groups", tag: "Groups of 6+", title: "Group saver", text: "Get 20% off tickets for friends, family, and office outings.", cta: "Claim offer" },
  { icon: "bi-mortarboard", category: "Tickets", tag: "Students", title: "Student night", text: "Show a valid student ID for discounted tickets every Thursday.", cta: "Claim offer" },
  { icon: "bi-sunrise", category: "Tickets", tag: "Before 2 PM", title: "Matinee special", text: "Enjoy lower ticket prices on all daytime screenings, any day.", cta: "Claim offer" },
  { icon: "bi-award", category: "Members", tag: "Members", title: "Gold member rewards", text: "Earn points on every visit and redeem them for free tickets and treats.", cta: "Join now" },
  { icon: "bi-heart", category: "Tickets", tag: "Couples", title: "Date night package", text: "Two premium seats, shared popcorn, and two drinks in one bundle.", cta: "Claim offer" },
  { icon: "bi-gift", category: "Groups", tag: "Birthdays", title: "Birthday celebration", text: "Host a private screening with a free cake slot and reserved seating.", cta: "Claim offer" },
];

function OffersGrid({ filter }) {
  const visible = filter === "All" ? OFFERS : OFFERS.filter((o) => o.category === filter);

  return (
    <section id="offers" className="offers-section">
      <Container>
        <Row className="g-4">
          {visible.map((offer) => (
            <Col key={offer.title} xs={12} sm={6} lg={3}>
              <OfferCard {...offer} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

/* ---------- Promo banner ---------- */
const PROMO_CODE = "LUMA30";

function PromoBanner() {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(PROMO_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="offers-section">
      <Container>
        <Row className="promo-banner align-items-center g-3 mx-0">
          <Col md={9}>
            <p className="gold small mb-1" style={{ letterSpacing: "2px" }}>LIMITED TIME</p>
            <h3 className="fs-5 mb-1">Get 30% off your first booking</h3>
            <p className="muted small mb-0">
              Use code {PROMO_CODE} at checkout. Valid until the end of the month.
            </p>
          </Col>
          <Col md={3} className="text-md-end">
            <Button className="btn-gold" onClick={copyCode}>
              {copied ? "Copied" : "Copy code"}
            </Button>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

/* ---------- How to redeem ---------- */
const STEPS = [
  { title: "Pick an offer", text: "Choose the deal that suits you." },
  { title: "Choose a showtime", text: "Select your film and seats." },
  { title: "Enter your code", text: "Apply it at checkout." },
  { title: "Enjoy the show", text: "Show your ticket at the door." },
];

function HowToRedeem() {
  return (
    <section className="offers-section text-center">
      <Container>
        <h2 className="fs-5 gold mb-4">How to redeem an offer</h2>
        <Row className="g-4">
          {STEPS.map((step, i) => (
            <Col key={step.title} xs={6} md={3}>
              <span className="step-circle">{i + 1}</span>
              <p className="mt-2 mb-1 fw-medium">{step.title}</p>
              <p className="muted small mb-0">{step.text}</p>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

/* ---------- Terms ---------- */
function OffersTerms() {
  return (
    <section className="offers-terms">
      <Container>
        Offers can't be combined. Terms apply. Subject to availability.
      </Container>
    </section>
  );
}

/* ---------- Page ---------- */
export default function CurrentOffers() {
  const [filter, setFilter] = useState("All");

  return (
    <main className="offers-page">
      <OffersHero />
      <OfferFilters active={filter} onChange={setFilter} />
      <OffersGrid filter={filter} />
      <PromoBanner />
      <HowToRedeem />
      <OffersTerms />
    </main>
  );
}
