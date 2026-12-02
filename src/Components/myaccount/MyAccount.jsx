import React from "react";
import { Container, Row, Col, Card, Button, Nav, ProgressBar, Form } from "react-bootstrap";
import "./MyAccount.css";
import PageBanner from "../PageBanner";

const menu = [
  "Overview",
  "My tickets",
  "Booking history",
  "Rewards",
  "Watchlist",
  "Payment methods",
  "Settings",
  "Help and support",
];

const quickActions = [
  { title: "Book tickets", text: "Pick a film and seats", href: "/book-now" },
  { title: "View showtimes", text: "See what plays near you", href: "/showtimes" },
  { title: "Redeem a code", text: "Offers and gift cards", href: "/current-offers" },
  { title: "Get help", text: "Refunds and changes", href: "/contact-us" },
];

const vouchers = [
  { label: "Free popcorn upgrade", action: "Redeem" },
  { label: "Two-for-one Tuesday voucher", action: "Redeem" },
  { label: "Gift card balance: [amount]", action: "Add funds" },
];

const bookings = [
  { day: "14", month: "Dec", title: "AVENGERS DOOMSDAY", info: "7:00 PM · Screen 1 · Seats F4, F5 · Booking [reference]" },
  { day: "20", month: "Dec", title: "CONJURING LAST RITE", info: "6:30 PM · Screen 2 · Seats C7, C8 · Booking [reference]" },
];

const watchlist = ["[Movie title]", "[Movie title]", "[Movie title]", "[Movie title]"];

const details = [
  { label: "Name", value: "[Full name]", action: "Edit" },
  { label: "Email", value: "[Email address]", action: "Edit" },
  { label: "Phone", value: "[Phone number]", action: "Edit" },
  { label: "Favourite cinema", value: "[Cinema location]", action: "Change" },
];

function AccountSidebar() {
  return (
    <Nav className="flex-column ac-side" aria-label="Account menu">
      {menu.map((item, i) => (
        <Nav.Link key={item} href="#" className={`ac-side-link ${i === 0 ? "active" : ""}`}>
          {item}
        </Nav.Link>
      ))}
    </Nav>
  );
}

function AccountWelcome() {
  return (
    <section>
      <h1 className="ac-title">Welcome back, [First name]</h1>
      <p className="ac-muted mt-2">Manage your tickets, rewards and details in one place.</p>
    </section>
  );
}

function QuickActions() {
  return (
    <Row className="g-3" as="section" aria-label="Quick actions">
      {quickActions.map((q) => (
        <Col key={q.title} xs={12} sm={6} xl={3}>
          <a href={q.href} className="ac-quick">
            <b>{q.title}</b>
            <span className="ac-muted">{q.text}</span>
          </a>
        </Col>
      ))}
    </Row>
  );
}

function MembershipAndVouchers() {
  return (
    <Row className="g-4">
      <Col xs={12} lg={6}>
        <Card className="ac-card h-100">
          <Card.Body>
            <h2 className="ac-h2">LUMA Gold member</h2>
            <p className="ac-muted my-2">[Member ID] · Member since [year]</p>
            <ProgressBar now={68} className="ac-progress my-3" aria-label="Progress to next tier" />
            <p className="ac-muted">[340] points to reach Platinum. Points are added after every visit.</p>
            <Button className="btn-outline-gold mt-3" variant="outline-gold" href="#">
              See my rewards
            </Button>
          </Card.Body>
        </Card>
      </Col>
      <Col xs={12} lg={6}>
        <Card className="ac-card h-100">
          <Card.Body>
            <h2 className="ac-h2">Available to use</h2>
            {vouchers.map((v) => (
              <div key={v.label} className="ac-row">
                <span>{v.label}</span>
                <a href="#">{v.action}</a>
              </div>
            ))}
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}

function UpcomingBookings() {
  return (
    <Card className="ac-card">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h2 className="ac-h2">Upcoming bookings</h2>
          <a href="#">View all</a>
        </div>
        {bookings.map((b, i) => (
          <div key={i} className="ac-row gap-3 flex-wrap">
            <div className="ac-date">
              <b>{b.day}</b>
              <small className="ac-muted">{b.month}</small>
            </div>
            <div className="flex-grow-1">
              <h3 className="ac-h3">{b.title}</h3>
              <p className="ac-muted mb-0">{b.info}</p>
            </div>
            <Button size="sm" className="btn-outline-gold" variant="outline-gold">Show ticket</Button>
            <Button size="sm" className="btn-outline-gold" variant="outline-gold">Change</Button>
          </div>
        ))}
      </Card.Body>
    </Card>
  );
}

function Watchlist() {
  return (
    <section>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="ac-h2">Your watchlist</h2>
        <a href="#">Edit list</a>
      </div>
      <Row className="g-3">
        {watchlist.map((m, i) => (
          <Col key={i} xs={6} md={3}>
            <div className="ac-poster">{m}</div>
          </Col>
        ))}
      </Row>
    </section>
  );
}

function DetailsAndNotifications() {
  return (
    <Row className="g-4">
      <Col xs={12} lg={6}>
        <Card className="ac-card h-100">
          <Card.Body>
            <h2 className="ac-h2">Personal details</h2>
            {details.map((d) => (
              <div key={d.label} className="ac-row">
                <div>
                  <p className="ac-muted mb-0">{d.label}</p>
                  <p className="mb-0">{d.value}</p>
                </div>
                <a href="#">{d.action}</a>
              </div>
            ))}
          </Card.Body>
        </Card>
      </Col>
      <Col xs={12} lg={6}>
        <Card className="ac-card h-100">
          <Card.Body>
            <h2 className="ac-h2">Notifications</h2>
            <div className="ac-row">
              <label htmlFor="n1">Booking reminders</label>
              <Form.Check type="switch" id="n1" defaultChecked className="ac-switch" />
            </div>
            <div className="ac-row">
              <label htmlFor="n2">New film alerts</label>
              <Form.Check type="switch" id="n2" defaultChecked className="ac-switch" />
            </div>
            <div className="ac-row">
              <label htmlFor="n3">Offers and promotions</label>
              <Form.Check type="switch" id="n3" className="ac-switch" />
            </div>
            <div className="ac-row">
              <span>Accessibility needs saved</span>
              <a href="#">Manage</a>
            </div>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}

const MyAccount = () => {
  return (
    <>
        <PageBanner   
        title="My Account" 
        subtitle="Manage your account and personal information."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN0R2vr3ddHXjuJGe6e68uZATCdENU72hezlzWYYL6TQ&s=10"
        />
        
       
    <div className="ac-page">
      <Container className="py-5">
        <Row className="g-5">
          <Col xs={12} lg={3}>
            <AccountSidebar />
          </Col>
          <Col xs={12} lg={9} className="d-flex flex-column gap-4">
            <AccountWelcome />
            <QuickActions />
            <MembershipAndVouchers />
            <UpcomingBookings />
            <Watchlist />
            <DetailsAndNotifications />
          </Col>
        </Row>
      </Container>
    </div>
  </>
  )
};

export default  MyAccount;
