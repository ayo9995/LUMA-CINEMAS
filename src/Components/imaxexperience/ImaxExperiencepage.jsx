import React from "react";
import { Container, Row, Col, Button, Card, Accordion } from "react-bootstrap";
import "./imax.css";
import PageBanner from "../PageBanner";

const stats = [
  { value: "26 m", label: "Screen width" },
  { value: "1.43:1", label: "Expanded aspect ratio" },
  { value: "12", label: "Sound channels" },
  { value: "4K", label: "Dual laser projection" },
];

const features = [
  { icon: "bi-aspect-ratio", title: "Giant screen", text: "Fills your field of view, with more picture on every film shot for IMAX." },
  { icon: "bi-lightbulb", title: "Laser projection", text: "Deeper blacks, brighter highlights and richer colour across the frame." },
  { icon: "bi-volume-up", title: "Immersive sound", text: "Precisely placed audio that moves around and above you." },
  { icon: "bi-badge-hd", title: "Stadium seating", text: "Wide recliners with a clear sightline from every row." },
  { icon: "bi-film", title: "Filmed for IMAX", text: "Select titles expand to the full screen height in key scenes." },
  { icon: "bi-cup-straw", title: "Premium lounge", text: "Pre-show snacks and drinks, delivered to your seat." },
];

const movies = [
  { title: "KAROSHI",genre: "Sci-fi", length: "2h 20m", times: "4:30 · 7:45 · 10:30", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfQlDkZnG-BMhc0Ut542i9g024vPJdxRu8F2REKVHDsA&s=10"},
  { title: "ANGRY BIRD 3", genre: "Action", length: "2h 05m", times: "3:15 · 6:30 · 9:45", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9Iu_TXrbRiXpuvBXBgAFDxRQqoa8qb6a6HbPRZ9p7hg&s=10" },
  { title: "CHILDREN OF BLOOD AND BONE", genre: "Adventure", length: "2h 35m", times: "1:00 · 5:00 · 8:30", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSrCrxe2mFi01gtYQuq8zXvDoSoi9gB-2yEc8HadYPag&s=10" },
  { title: "MOANA", genre: "Drama", length: "2h 10m", times: "2:00 · 6:00 · 9:15", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIa-axpaphc_Ks2IgTgcW0qqa1AVfLr3G1tGVurNAT3Q&s=10" },
];

const tickets = [
  { name: "Standard", price: "$$", text: "Reserved IMAX seat" },
  { name: "Prime centre", price: "$$$", text: "Best sightline and sound", featured: true },
  { name: "Lounge recliner", price: "$$$$", text: "Recliner plus snack combo" },
];

const faqs = [
  { q: "What makes IMAX different from a standard screen?", a: "A larger screen, laser projection and a custom sound system, all tuned for IMAX films." },
  { q: "Which seats give the best view?", a: "The centre rows, about two thirds of the way back, give the best picture and sound." },
  { q: "Are 3D glasses included?", a: "Yes, glasses are included with every 3D ticket." },
  { q: "Can I book the IMAX auditorium for a private event?", a: "Yes. Contact our team to plan a private screening." },
];

function ImaxHero() {
  return (

    <>
        <PageBanner 
        title="IMAX@Eperience" 
        subtitle="Feel Every Moment. Live Every Scene."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDgXvIiTTf15FajVYVjH-BJtO8_NpOvzWJORGagzGc-Q&s=10"
        />
         
    <section className="imax-section alt text-center">
      <Container>
        <p className="imax-gold mb-2">The LUMA IMAX Experience</p>
        <h1 className="mb-3">See it bigger. Hear it deeper. Feel every frame.</h1>
        <p className="imax-muted mx-auto mb-4" style={{ maxWidth: 520 }}>
          Our IMAX auditorium puts you inside the story with a floor-to-ceiling screen,
          laser projection and immersive sound.
        </p>
        <Button className="imax-btn-gold me-2">Book IMAX tickets</Button>
        <Button variant="outline-warning" className="imax-btn-outline">View showtimes</Button>
      </Container>
    </section>
    </>
  );
}

function ImaxStats() {
  return (
    <section style={{ borderBottom: "1px solid var(--luma-line)" }}>
      <Container>
        <Row className="g-0">
          {stats.map((s) => (
            <Col xs={6} md={3} key={s.label} className="imax-stat">
              <h3>{s.value}</h3>
              <small className="imax-muted">{s.label}</small>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function WhyImax() {
  return (
    <section className="imax-section">
      <Container>
        <h2 className="mb-4">Built for the biggest stories</h2>
        <Row className="g-3">
          {features.map((f) => (
            <Col md={6} lg={4} key={f.title}>
              <Card className="imax-card">
                <Card.Body>
                  <i className={`bi ${f.icon} imax-gold fs-3`} aria-hidden="true"></i>
                  <Card.Title className="mt-2">{f.title}</Card.Title>
                  <Card.Text className="imax-muted">{f.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function NowShowingImax() {
  return (
    <section className="imax-section alt">
      <Container>
        <h2 className="mb-4">Now showing in IMAX</h2>
        <Row className="g-3">
          {movies.map((m, i) => (
            <Col xs={6} md={3} key={i}>
              {m.image ? (
                <img src={m.image} alt={m.title} className="imax-poster" />
              ) : (
                <div className="imax-poster" />
              )}
              <h6 className="mt-2 mb-0">{m.title}</h6>
              <small className="imax-muted d-block">{m.genre} · {m.length}</small>
              <small className="imax-gold">{m.times}</small>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function ImaxTickets() {
  return (
    <section className="imax-section">
      <Container>
        <h2 className="mb-4">Choose your seat</h2>
        <Row className="g-3">
          {tickets.map((t) => (
            <Col md={4} key={t.name}>
              <Card className={`imax-card text-center ${t.featured ? "featured" : ""}`}>
                <Card.Body>
                  {t.featured && <span className="badge imax-btn-gold mb-2">Most popular</span>}
                  <p className="imax-muted mb-1">{t.name}</p>
                  <h3 className={t.featured ? "imax-gold" : ""}>{t.price}</h3>
                  <p className="imax-muted mb-0">{t.text}</p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function ImaxFaq() {
  return (
    <section className="imax-section alt">
      <Container>
        <h2 className="mb-4">Before you book</h2>
        <Accordion className="imax-faq" flush>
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

function ImaxCta() {
  return (
    <section className="imax-section text-center" style={{ borderBottom: 0 }}>
      <Container>
        <h2 className="mb-2">Ready for the big screen?</h2>
        <p className="imax-muted mb-4">Reserve your seat before the lights go down.</p>
        <Button className="imax-btn-gold">Book IMAX tickets</Button>
      </Container>
    </section>
  );
}

export default function ImaxExperience() {
  return (
    <div className="imax-page">
      <ImaxHero />
      <ImaxStats />
      <WhyImax />
      <NowShowingImax />
      <ImaxTickets />
      <ImaxFaq />
      <ImaxCta />
    </div>
  );
}
