import React, { useState } from "react";
import { Container, Row, Col, Accordion, Button, Form } from "react-bootstrap";
import './FAQS.css';
import PageBanner from "../PageBanner";

const categories = [
  "Tickets and booking",
  "Showtimes",
  "Food and drinks",
  "Premium screens",
  "Gift cards and offers",
  "Accessibility",
];

const faqs = [
  { cat: "Tickets and booking", q: "How do I book tickets online?", a: "Choose a film on the Showtimes page, pick a time, select your seats and pay. Your e-ticket arrives by email and in your account." },
  { cat: "Tickets and booking", q: "Can I change or cancel a booking?", a: "Open Your bookings in your account and choose Change or Cancel. Refund and exchange windows are shown on your confirmation." },
  { cat: "Tickets and booking", q: "Do children need a ticket?", a: "Every guest needs a ticket for the screening. Age ratings apply, and under-age guests must be with an adult for restricted films." },
  { cat: "Tickets and booking", q: "I lost my e-ticket. What should I do?", a: "Sign in and open Your bookings to see it again, or bring your booking reference and a photo ID to the box office." },
  { cat: "Showtimes", q: "How far ahead are showtimes posted?", a: "New times are added weekly. Check the Showtimes page for the current schedule at your cinema." },
  { cat: "Showtimes", q: "Do you show trailers before the film?", a: "Yes. The listed time is when trailers begin, so the main feature starts a little later." },
  { cat: "Food and drinks", q: "Can I order snacks in advance?", a: "Add snacks when you book, then collect them at the concession counter with your ticket." },
  { cat: "Food and drinks", q: "Can I bring my own food?", a: "Outside food and drinks are not allowed in the screens. Our menu includes options for common dietary needs." },
  { cat: "Premium screens", q: "What makes IMAX and Dolby Cinema different?", a: "Both pair a bigger picture with powerful sound. See the IMAX and Dolby Cinema pages for what each one offers and which films play there." },
  { cat: "Gift cards and offers", q: "Can I use a gift card with an offer?", a: "Yes. Apply the offer code first, then pay the remaining balance with your gift card at checkout." },
  { cat: "Accessibility", q: "Are your cinemas wheelchair accessible?", a: "Yes. Choose wheelchair spaces when you select seats, and a companion seat is held beside them." },
  { cat: "Accessibility", q: "Do you offer captioned or audio-described shows?", a: "Filter the Showtimes page by Accessible screenings to see these sessions." },
];

const styles = `
.faq-page { background:#000; color:#E8E2D0; }
.faq-hero { background:#0A0A0A; border-bottom:1px solid #2a2410; padding:72px 0 48px; text-align:center; }
.faq-title { font-family:'Cormorant Garamond',Georgia,serif; font-weight:600; color:#fff; font-size:clamp(2.5rem,6vw,4.25rem); line-height:1.05; }
.faq-muted { color:#BDB6A0; }
.faq-search { max-width:560px; height:52px; margin:0 auto; background:#000; border:1px solid #D4AF37; color:#fff; border-radius:0; }
.faq-search:focus { background:#000; color:#fff; border-color:#F1D77A; box-shadow:0 0 0 .2rem rgba(212,175,55,.25); }
.faq-search::placeholder { color:#8d8670; }
.faq-chip { min-height:44px; padding:0 20px; border:1px solid #5a4a1a; border-radius:999px; background:transparent; color:#E8E2D0; font-weight:500; }
.faq-chip:hover { border-color:#D4AF37; color:#fff; }
.faq-chip.active { background:#D4AF37; border-color:#D4AF37; color:#000; }
.faq-group-title { font-family:'Cormorant Garamond',Georgia,serif; font-weight:600; font-size:2rem; color:#D4AF37; margin-bottom:.75rem; }
.faq-page .accordion { --bs-accordion-bg:transparent; --bs-accordion-border-color:#2a2410; --bs-accordion-btn-focus-box-shadow:0 0 0 .2rem rgba(212,175,55,.25); }
.faq-page .accordion-item { background:transparent; border:0; border-bottom:1px solid #2a2410; border-radius:0; }
.faq-page .accordion-button { background:transparent; color:#fff; font-weight:500; font-size:1.05rem; padding:18px 0; box-shadow:none; }
.faq-page .accordion-button:not(.collapsed) { background:transparent; color:#fff; }
.faq-page .accordion-button::after { filter:invert(76%) sepia(50%) saturate(600%) hue-rotate(5deg); }
.faq-page .accordion-body { padding:0 0 20px; color:#BDB6A0; max-width:70ch; }
.faq-help { border:1px solid #5a4a1a; padding:28px; }
.faq-help h3 { font-family:'Cormorant Garamond',Georgia,serif; font-weight:600; color:#fff; }
.faq-help a { color:#D4AF37; }
.faq-help a:hover { color:#F1D77A; }
.btn-gold { background:#D4AF37; border-color:#D4AF37; color:#000; font-weight:600; border-radius:0; min-height:48px; display:flex; align-items:center; justify-content:center; }
.btn-gold:hover { background:#F1D77A; border-color:#F1D77A; color:#000; }
@media (min-width:992px) { .faq-side { position:sticky; top:24px; } }
`;

function FaqHero({ query, setQuery, active, setActive }) {
  return (
    <section className="faq-hero">
      <Container>
        <h1 className="faq-title">Frequently asked questions</h1>
        <p className="faq-muted mx-auto my-3" style={{ maxWidth: 520 }}>
          Quick answers about tickets, showtimes, snacks and our screens. Search, or pick a topic below.
        </p>
        <Form.Label htmlFor="faq-q" className="visually-hidden">
          Search questions
        </Form.Label>
        <Form.Control
          id="faq-q"
          type="search"
          className="faq-search"
          placeholder="Search for refunds, seating, accessibility…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              className={`faq-chip ${active === c ? "active" : ""}`}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FaqList({ items }) {
  const visibleCats = categories.filter((c) => items.some((f) => f.cat === c));

  if (visibleCats.length === 0) {
    return (
      <p className="faq-muted">
        No questions match your search. Try a different word, or contact us and we will help.
      </p>
    );
  }

  return (
    <>
      {visibleCats.map((c) => (
        <div key={c} className="mb-5">
          <h2 className="faq-group-title">{c}</h2>
          <Accordion flush>
            {items
              .filter((f) => f.cat === c)
              .map((f, i) => (
                <Accordion.Item eventKey={`${c}-${i}`} key={f.q}>
                  <Accordion.Header>{f.q}</Accordion.Header>
                  <Accordion.Body>{f.a}</Accordion.Body>
                </Accordion.Item>
              ))}
          </Accordion>
        </div>
      ))}
    </>
  );
}

function FaqSidebar() {
  return (
    <aside className="faq-side d-flex flex-column gap-3">
      <div className="faq-help">
        <h3 className="fs-4">Still need help?</h3>
        <p className="faq-muted small mb-3">Our team replies to every message.</p>
        <Button href="contactus" className="btn-gold">
          Contact us
        </Button>
      </div>
      <div className="faq-help">
        <h3 className="fs-5">Lost something?</h3>
        <p className="faq-muted small mb-0">
          Report an item on our <a href="/lost-and-found">Lost and found</a> page.
        </p>
      </div>
      <div className="faq-help">
        <h3 className="fs-5">Planning a group event?</h3>
        <p className="faq-muted small mb-0">
          See <a href="/special-events">Special events</a> for private screenings and parties.
        </p>
      </div>
    </aside>
  );
}

const FAQsPage = () => {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");

  const q = query.trim().toLowerCase();
  const items = faqs.filter(
    (f) =>
      (active === "All" || f.cat === active) &&
      (!q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q))
  );

  return (

    <>
        <PageBanner
        title="FAQs" 
        subtitle="Find Answers to Your Questions"
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAFpmvWzrDxC7lvKJcL0buk4RVReSbLfguc_8sUdsTzA&s=10"
        />
        
    <div className="faq-page">
      <style>{styles}</style>
      <FaqHero query={query} setQuery={setQuery} active={active} setActive={setActive} />
      <section className="py-5">
        <Container>
          <Row className="g-5">
            <Col lg={8}>
              <FaqList items={items} />
            </Col>
            <Col lg={4}>
              <FaqSidebar />
            </Col>
          </Row>
        </Container>
      </section>
    </div>
    </>
  );
};

export default FAQsPage;
