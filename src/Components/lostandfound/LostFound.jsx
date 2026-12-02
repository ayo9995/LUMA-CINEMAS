import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Form, Badge, Accordion, Alert } from "react-bootstrap";
import "./LostFound.css";
import PageBanner from "../PageBanner";

const categories = ["All", "Bags", "Phones", "Clothing", "Keys", "Other"];

const foundItems = [
  { id: 1, name: "Black umbrella", category: "Other", place: "Screen 3", date: "28 Nov, evening show" },
  { id: 2, name: "Blue water bottle", category: "Other", place: "Screen 1", date: "27 Nov, matinee" },
  { id: 3, name: "Set of house keys", category: "Keys", place: "Lobby", date: "27 Nov, late show" },
  { id: 4, name: "Round glasses", category: "Other", place: "Screen 5", date: "26 Nov, evening show" },
  { id: 5, name: "Grey hoodie", category: "Clothing", place: "Screen 2", date: "25 Nov, matinee" },
  { id: 6, name: "Black leather wallet", category: "Bags", place: "Screen 4", date: "25 Nov, late show" },
];

const steps = [
  { title: "Search or report", text: "Browse recent finds below. If yours is not there, send us the details of what you lost." },
  { title: "We check and confirm", text: "Our team matches your report with items on hand and replies by email or phone." },
  { title: "Collect your item", text: "Bring a photo ID to the guest desk. We can also arrange delivery for a fee." },
];

const faqs = [
  { q: "How long do you keep found items?", a: "We keep items for [NUMBER] days. Valuables such as phones and wallets are stored securely at the guest desk." },
  { q: "What do I need to collect my item?", a: "A photo ID and a description of the item. For high-value items we may ask for proof of ownership." },
  { q: "Can someone collect it for me?", a: "Yes. Send us their name and they bring their own photo ID plus a message from you." },
  { q: "Can you post it to me?", a: "We can arrange delivery for a fee. Mention it in your report and we will confirm the cost." },
];

function LostAndFoundHero({ query, setQuery }) {
  return (

      <section className="lf-section lf-hero">
        <Container className="text-center">
          <h1 className="lf-title">Left something behind? Let us help you find it.</h1>
          <p className="lf-muted mx-auto mb-4" style={{ maxWidth: 560 }}>
            Search the items our team has found, or report what you lost. We check every screen after each show.
          </p>
          <Row className="g-3 justify-content-center text-start">
            <Col xs={12} md={6}>
              <Form.Label htmlFor="lf-search">What did you lose?</Form.Label>
              <Form.Control
                id="lf-search"
                className="lf-input"
                placeholder="Umbrella, phone, glasses, keys"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </Col>
            <Col xs={12} md={3}>
              <Form.Label htmlFor="lf-cinema">Cinema</Form.Label>
              <Form.Select id="lf-cinema" className="lf-input">
                <option>All LUMA cinemas</option>
                <option>[BRANCH NAME]</option>
              </Form.Select>
            </Col>
            <Col xs={12} md="auto" className="d-flex align-items-end">
              <Button className="btn-gold w-100" href="#found">
                Search found items
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
  
  );
}

function HowItWorks() {
  return (
    <section className="lf-section">
      <Container>
        <h2 className="lf-h2">How it works</h2>
        <p className="lf-muted mb-4">Three steps from lost to returned.</p>
        <Row className="g-3">
          {steps.map((s, i) => (
            <Col key={s.title} xs={12} md={4}>
              <Card className="lf-card h-100">
                <Card.Body>
                  <div className="lf-step">{i + 1}</div>
                  <Card.Title className="mt-2">{s.title}</Card.Title>
                  <Card.Text className="lf-muted">{s.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function RecentlyFound({ query }) {
  const [category, setCategory] = useState("All");
  const [claimed, setClaimed] = useState(null);

  const items = foundItems.filter(
    (i) =>
      (category === "All" || i.category === category) &&
      i.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <section className="lf-section lf-alt" id="found">
      <Container>
        <div className="d-flex justify-content-between align-items-end flex-wrap gap-3 mb-4">
          <div>
            <h2 className="lf-h2">Recently found</h2>
            <p className="lf-muted mb-0">Items are held for 30 days before we donate them.</p>
          </div>
          <div className="d-flex gap-2 flex-wrap">
            {categories.map((c) => (
              <Badge
                as="button"
                type="button"
                key={c}
                pill
                className={`lf-tag ${category === c ? "active" : ""}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </Badge>
            ))}
          </div>
        </div>

        {claimed && (
          <Alert variant="dark" className="lf-alert" dismissible onClose={() => setClaimed(null)}>
            Thanks. Bring a photo ID to the guest desk to collect the {claimed.toLowerCase()}, or send us a report below.
          </Alert>
        )}

        {items.length === 0 ? (
          <p className="lf-muted">
            Nothing matches yet. Fill in the report below and we will look out for it.
          </p>
        ) : (
          <Row className="g-3">
            {items.map((i) => (
              <Col key={i.id} xs={12} sm={6} lg={3}>
                <Card className="lf-card h-100">
                  <div className="lf-photo">Photo of item</div>
                  <Card.Body>
                    <Card.Title className="fs-6">{i.name}</Card.Title>
                    <Card.Text className="lf-muted small">
                      Found in {i.place}
                      <br />
                      {i.date}
                    </Card.Text>
                    <Button className="btn-outline-gold w-100" variant="outline-gold" onClick={() => setClaimed(i.name)}>
                      This is mine
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </section>
  );
}

function ReportLostItem() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="lf-section" id="report">
      <Container>
        <Row className="g-5">
          <Col xs={12} lg={5}>
            <h2 className="lf-h2">Report a lost item</h2>
            <p className="lf-muted">
              The more detail you give, the faster we can match it. We never share your contact details.
            </p>
            <p className="lf-muted small">
              Tip: mention colour, brand and anything unique, like a case, sticker or engraving.
            </p>
          </Col>
          <Col xs={12} lg={7}>
            {sent ? (
              <Alert variant="dark" className="lf-alert">
                Report received. We will email you as soon as we find a match.
              </Alert>
            ) : (
              <Card className="lf-card">
                <Card.Body>
                  <Form onSubmit={handleSubmit}>
                    <Row className="g-3">
                      <Col xs={12}>
                        <Form.Label htmlFor="lf-name">Full name</Form.Label>
                        <Form.Control id="lf-name" className="lf-input" required />
                      </Col>
                      <Col xs={12} md={6}>
                        <Form.Label htmlFor="lf-email">Email</Form.Label>
                        <Form.Control id="lf-email" type="email" className="lf-input" required />
                      </Col>
                      <Col xs={12} md={6}>
                        <Form.Label htmlFor="lf-phone">Phone</Form.Label>
                        <Form.Control id="lf-phone" type="tel" className="lf-input" />
                      </Col>
                      <Col xs={12} md={6}>
                        <Form.Label htmlFor="lf-branch">Cinema</Form.Label>
                        <Form.Select id="lf-branch" className="lf-input">
                          <option>LUMA CINEMAS</option>
                        </Form.Select>
                      </Col>
                      <Col xs={12} md={6}>
                        <Form.Label htmlFor="lf-date">Date of visit</Form.Label>
                        <Form.Control id="lf-date" type="date" className="lf-input" required />
                      </Col>
                      <Col xs={12} md={6}>
                        <Form.Label htmlFor="lf-screen">Screen (if you know it)</Form.Label>
                        <Form.Select id="lf-screen" className="lf-input">
                          <option>Not sure</option>
                          <option>Screen 1</option>
                          <option>Screen 2</option>
                        </Form.Select>
                      </Col>
                      <Col xs={12} md={6}>
                        <Form.Label htmlFor="lf-category">Category</Form.Label>
                        <Form.Select id="lf-category" className="lf-input">
                          <option>Bag or wallet</option>
                          <option>Phone or tablet</option>
                          <option>Clothing</option>
                          <option>Keys</option>
                          <option>Other</option>
                        </Form.Select>
                      </Col>
                      <Col xs={12}>
                        <Form.Label htmlFor="lf-desc">Describe the item</Form.Label>
                        <Form.Control id="lf-desc" as="textarea" rows={4} className="lf-input" required />
                      </Col>
                      <Col xs={12}>
                        <Button type="submit" className="btn-gold">
                          Send report
                        </Button>
                      </Col>
                    </Row>
                  </Form>
                </Card.Body>
              </Card>
            )}
          </Col>
        </Row>
      </Container>
    </section>
  );
}

function CommonQuestions() {
  return (
    <section className="lf-section lf-alt">
      <Container style={{ maxWidth: 860 }}>
        <h2 className="lf-h2 mb-4">Common questions</h2>
        <Accordion flush className="lf-accordion">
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

function TalkToSomeone() {
  return (

    <section className="lf-cta">
      <Container className="d-flex justify-content-between align-items-center flex-wrap gap-3">
        <div>
          <h2 className="lf-cta-title">Prefer to talk to someone?</h2>
          <p className="mb-0">Guest desk open [OPENING HOURS]</p>
        </div>
        <div className="fw-semibold">
          07045650572
          <br />
          aremuayomide463gmail.com
        </div>
      </Container>
    </section>
  );
}

const LostFound = () => {
  const [query, setQuery] = useState("");

  return (
<>
           <PageBanner
        title="Lost&Found" 
        subtitle="Lost something? Let’s help you find it."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRemFf3GPN0_B-ep0-HmcQCuqYohyUGR0-AFu4eU2wOlA&s=10"
        />
        
    <div className="lf-page">
      <LostAndFoundHero query={query} setQuery={setQuery} />
      <HowItWorks />
      <RecentlyFound query={query} />
      <ReportLostItem />
      <CommonQuestions />
      <TalkToSomeone />
    </div>
    </>
  );
};

export default LostFound;
