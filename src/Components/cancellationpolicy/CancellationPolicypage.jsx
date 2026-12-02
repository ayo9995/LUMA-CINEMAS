import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Table, Collapse } from "react-bootstrap";
import PageBanner from "../PageBanner";

const styles = `
.cp-page { background:#0b0b0b; color:#f2eee4; }
.cp-section { padding:48px 0 8px; }
.cp-label { color:#d4af37; font-size:.85rem; margin-bottom:14px; }
.cp-muted { color:#8f897a; }
.cp-soft { color:#b8b2a2; }
.cp-icon { color:#d4af37; font-size:1.5rem; }
.cp-hero { text-align:center; background:#14110a; border-bottom:1px solid #2a2418; padding:56px 0 44px; }
.cp-title { font-size:2rem; font-weight:500; }
.cp-card { background:#14110a; border:1px solid #3a3220; border-radius:10px; height:100%; color:#f2eee4; }
.cp-card.cp-featured { border-color:#d4af37; }
.cp-step { border-top:2px solid #d4af37; padding-top:10px; }
.cp-table { --bs-table-bg:transparent; --bs-table-color:#f2eee4; border-color:#2a2418; }
.cp-table thead th { background:#14110a; color:#d4af37; font-weight:400; border-color:#2a2418; }
.cp-table td { border-color:#2a2418; }
.cp-faq { border:1px solid #3a3220; border-radius:10px; overflow:hidden; }
.cp-faq-q { width:100%; background:transparent; border:0; color:#f2eee4; text-align:left; padding:14px 16px; display:flex; justify-content:space-between; align-items:center; }
.cp-faq-item + .cp-faq-item { border-top:1px solid #2a2418; }
.cp-faq-a { padding:0 16px 14px; color:#b8b2a2; font-size:.9rem; }
.cp-cta { background:#d4af37; color:#1a1405; border-radius:12px; padding:26px; }
.btn-gold-dark { background:#0b0b0b; color:#d4af37; border:1px solid #0b0b0b; }
.btn-gold-dark:hover { background:#1a1405; color:#d4af37; }
.btn-outline-dark-gold { background:transparent; color:#1a1405; border:1px solid #1a1405; }
.btn-outline-dark-gold:hover { background:#1a1405; color:#d4af37; }
`;

const tiers = [
  { icon: "bi-check-circle", title: "100% refund", when: "More than 24 hours before showtime", note: "Back to your original payment method", featured: true },
  { icon: "bi-clock-history", title: "50% credit", when: "2 to 24 hours before showtime", note: "Issued as LUMA credit, valid 6 months" },
  { icon: "bi-x-circle", title: "No refund", when: "Less than 2 hours before showtime", note: "Contact us if something went wrong" },
];

const steps = [
  { title: "Sign in", text: "Use your LUMA account or booking email." },
  { title: "Open your bookings", text: "Find the showing you want to cancel." },
  { title: "Select cancel", text: "See your refund amount before you confirm." },
  { title: "Get confirmation", text: "A confirmation email arrives within minutes." },
];

const policies = [
  { type: "Standard screen", by: "2 hours", refund: "Full refund or credit" },
  { type: "IMAX and Dolby", by: "24 hours", refund: "Full refund" },
  { type: "Special events", by: "72 hours", refund: "Credit only" },
  { type: "Private hire", by: "7 days", refund: "Deposit is non-refundable" },
  { type: "Gift cards", by: "Not applicable", refund: "Not refundable" },
];

const goodToKnow = [
  { icon: "bi-film", title: "If LUMA cancels a showing", text: "You get a full refund automatically, whatever the timing." },
  { icon: "bi-calendar-event", title: "Change instead of cancel", text: "Move to another showtime for free up to 2 hours before." },
  { icon: "bi-credit-card", title: "Refund timing", text: "Refunds reach your account in 3 to 7 business days." },
  { icon: "bi-cup-straw", title: "Food and add-ons", text: "Pre-ordered snacks are refunded with the ticket." },
];

const faqs = [
  { q: "Can I cancel just one ticket in my order?", a: "Yes. Select the ticket you want to remove on the cancel screen. The rest of your order stays booked." },
  { q: "What if I booked as a guest?", a: "Use the link in your booking confirmation email, or contact support with your booking reference." },
  { q: "Can I use my credit on any film?", a: "Yes. LUMA credit works on any showing, format, or snack order until it expires." },
  { q: "I missed my showing. Can I get a refund?", a: "Missed showings aren't refundable, but contact support and we'll look at your booking." },
];

function CancellationHero() {
  return (
   
      <section className="cp-hero">
        <Container>
          <i className="bi bi-ticket-perforated cp-icon"></i>
          <h1 className="cp-title mt-2">Cancellation policy</h1>
          <p className="cp-soft mx-auto mb-0" style={{ maxWidth: 480 }}>
            Plans change. Here's how cancelling and refunds work at LUMA, so you know what to expect before you book.
          </p>
        </Container>
      </section>
    
  );
}

function RefundTiers() {
  return (
    <section className="cp-section">
      <Container>
        <p className="cp-label">When you cancel decides your refund</p>
        <Row className="g-3">
          {tiers.map((t) => (
            <Col key={t.title} xs={12} md={4}>
              <Card className={`cp-card ${t.featured ? "cp-featured" : ""}`}>
                <Card.Body>
                  <i className={`bi ${t.icon} cp-icon`}></i>
                  <Card.Title className="fs-4 fw-medium mt-2 mb-1">{t.title}</Card.Title>
                  <Card.Text className="mb-1">{t.when}</Card.Text>
                  <small className="cp-muted">{t.note}</small>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function HowToCancel() {
  return (
    <section className="cp-section">
      <Container>
        <p className="cp-label">How to cancel a booking</p>
        <Row className="g-3">
          {steps.map((s) => (
            <Col key={s.title} xs={12} sm={6} lg={3}>
              <div className="cp-step">
                <div className="fw-medium">{s.title}</div>
                <small className="cp-muted">{s.text}</small>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function PolicyByType() {
  return (
    <section className="cp-section">
      <Container>
        <p className="cp-label">Policy by booking type</p>
        <div className="table-responsive" style={{ border: "1px solid #3a3220", borderRadius: 10 }}>
          <Table className="cp-table mb-0">
            <thead>
              <tr>
                <th>Booking</th>
                <th>Cancel by</th>
                <th>Refund</th>
              </tr>
            </thead>
            <tbody>
              {policies.map((p) => (
                <tr key={p.type}>
                  <td>{p.type}</td>
                  <td>{p.by}</td>
                  <td className="cp-soft">{p.refund}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </Container>
    </section>
  );
}

function GoodToKnow() {
  return (
    <section className="cp-section">
      <Container>
        <p className="cp-label">Good to know</p>
        <Row className="g-4">
          {goodToKnow.map((g) => (
            <Col key={g.title} xs={12} md={6} lg={3}>
              <div className="d-flex gap-3">
                <i className={`bi ${g.icon} cp-icon`}></i>
                <div>
                  <div className="fw-medium">{g.title}</div>
                  <small className="cp-muted">{g.text}</small>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function CancellationFaqs() {
  const [open, setOpen] = useState(null);

  return (
    <section className="cp-section">
      <Container>
        <p className="cp-label">Common questions</p>
        <div className="cp-faq">
          {faqs.map((f, i) => (
            <div key={f.q} className="cp-faq-item">
              <button
                type="button"
                className="cp-faq-q"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span>{f.q}</span>
                <i className={`bi ${open === i ? "bi-dash" : "bi-plus"} cp-icon fs-5`}></i>
              </button>
              <Collapse in={open === i}>
                <div>
                  <div className="cp-faq-a">{f.a}</div>
                </div>
              </Collapse>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function NeedHelp() {
  return (
    <section className="cp-section pb-5">
      <Container>
        <div className="cp-cta d-flex align-items-center justify-content-between flex-wrap gap-3">
          <div>
            <h2 className="fs-4 fw-medium mb-1">Need help with a cancellation?</h2>
            <div>Our team replies within one business day.</div>
          </div>
          <div className="d-flex gap-2">
            <Button className="btn-gold-dark" href="/contact-us">
              Contact support
            </Button>
            <Button className="btn-outline-dark-gold" href="/account">
              View my bookings
            </Button>
          </div>
        </div>
        <p className="text-center cp-muted small mt-4 mb-0">Policy last updated December 2026</p>
      </Container>
    </section>
  );
}

const CancellationPolicypage = () => {
  return (
    <>
    <PageBanner
        title="Cancellation Policy" 
        subtitle="Understanding Our Cancellation Policy"
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQJOkcP1KOAeypyYpZRq5k6K_EbYvZ_y6HGIxmFbIXcw&s=10"
        />
    <div className="cp-page">
      <style>{styles}</style>
      <CancellationHero />
      <RefundTiers />
      <HowToCancel />
      <PolicyByType />
      <GoodToKnow />
      <CancellationFaqs />
      <NeedHelp />
    </div>
    </>
  );
};

export default CancellationPolicypage;
