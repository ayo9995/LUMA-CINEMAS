
import React from 'react';
import {
  Accordion,
  Button,
  Card,
  Col,
  Container,
  Row
} from 'react-bootstrap';

import './BookingAssistance.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import PageBanner from '../PageBanner';

const bookingSteps = [
  {
    number: '01',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRlia6pXlY0LOsgqB9fGDHBkknoGJmyMd58hPK_LFHMg&s=10',
    title: 'Choose Your Movie',
    text: 'Browse our Now Showing and Coming Soon movies. Select the movie you would love to watch.'
  },
  {
    number: '02',
    image: 'showtime img.png',
    title: 'Select Your Showtime',
    text: 'Choose your preferred cinema, date, showtime and available seats.'
  },
  {
    number: '03',
    image: 'luma_confirm_your_tickets.png',
    title: 'Confirm Your Tickets',
    text: 'Complete your payment and receive your booking confirmation and e-ticket.'
  }
];

const supportOptions = [
  {
    icon: 'bi bi-credit-card',
    title: 'Payment Issues',
    text: 'Having trouble completing your payment? We can help you resolve failed or pending transactions.'
  },
  {
    icon: 'bi bi-ticket-perforated',
    title: 'Ticket Confirmation',
    text: "Haven't received your ticket? Contact us for help retrieving your booking confirmation."
  },
  {
    icon: 'bi bi-calendar-event',
    title: 'Change Your Booking',
    text: 'Need to change your showtime or booking details? Our support team can guide you.'
  },
  {
    icon: 'bi bi-arrow-counterclockwise',
    title: 'Cancellations & Refunds',
    text: 'Learn about our cancellation policy and how to request a refund if eligible.'
  }
];

function BookingAssistancePage() {
  return (
    <>
     <PageBanner
        title="Booking Assistance" 
        subtitle="More than a brand, it's an experience."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRZJsWBQ9JMOO_gM4xme9HvSRmpzyn8lJDLQGEpUm_7g&s=10"
        />
        
    <div className="booking-assistance">

      {/* HERO SECTION */}
      <section className="booking-hero">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <p className="gold-text">BOOKING ASSISTANCE</p>

              <h1>
                We're Here to Help You
                <span> Book Your Movie Experience.</span>
              </h1>

              <p className="hero-description">
                From selecting your movie to confirming your tickets,
                we're here to guide you every step of the way.
              </p>

              <Button href="/contactus" className="gold-btn">
                <i className="bi bi-headset me-2"></i>
                CONTACT SUPPORT
              </Button>

              <Button href="/faqs" className="outline-btn">
                VIEW FAQS
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      {/* HOW BOOKING WORKS */}
      <section className="booking-steps section-space">
        <Container>
          <div className="section-heading">
            <p className="gold-text">A SIMPLE PROCESS</p>
            <h2>How Booking Works</h2>
            <p>Enjoy a smooth and easy booking experience in three simple steps.</p>
          </div>

          <Row className="g-4">
            {bookingSteps.map((step, index) => (
              <Col md={4} key={step.number}>
                <Card className="step-card h-100">
                  <div className="step-image">
                    <Card.Img variant="top" src={step.image} />
                    <span className="step-number">{step.number}</span>
                  </div>

                  <Card.Body>
                    <h4>{step.title}</h4>
                    <p>{step.text}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* BOOKING SUPPORT */}
      <section className="booking-support section-space">
        <Container>
          <div className="section-heading">
            <p className="gold-text">WE'RE HERE FOR YOU</p>
            <h2>How Can We Help You?</h2>
            <p>
              Whatever issue you experience while booking,
              our support team is ready to assist.
            </p>
          </div>

          <Row className="g-4">
            {supportOptions.map((item, index) => (
              <Col sm={6} lg={3} key={index}>
                <Card className="support-card h-100">
                  <Card.Body>
                    <i className={`${item.icon} support-icon`}></i>
                    <h5>{item.title}</h5>
                    <p>{item.text}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="booking-faq section-space">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={5}>
              <img
                src="/images/movie-experience.jpg"
                alt="Guests enjoying a movie at LUMA Cinemas"
                className="faq-image"
              />
            </Col>

            <Col lg={7}>
              <p className="gold-text">NEED AN ANSWER?</p>
              <h2>Frequently Asked Questions</h2>
              <p className="faq-intro">
                Find answers to some of the most common questions
                about booking your movie tickets.
              </p>

              <Accordion flush>
                <Accordion.Item eventKey="0">
                  <Accordion.Header>
                    How do I book tickets on LUMA Cinemas?
                  </Accordion.Header>
                  <Accordion.Body>
                    Browse our movies, select your preferred movie,
                    choose a cinema and showtime, select your seats
                    and complete your payment.
                  </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item eventKey="1">
                  <Accordion.Header>
                    What happens if my payment fails?
                  </Accordion.Header>
                  <Accordion.Body>
                    Check your payment status before trying again.
                    If money was deducted but your booking was not
                    confirmed, contact our support team with your
                    transaction details.
                  </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item eventKey="2">
                  <Accordion.Header>
                    How will I receive my movie ticket?
                  </Accordion.Header>
                  <Accordion.Body>
                    Your booking confirmation and ticket will be
                    displayed or sent through the contact method
                    provided during booking, depending on the
                    booking system.
                  </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item eventKey="3">
                  <Accordion.Header>
                    Can I change my movie showtime?
                  </Accordion.Header>
                  <Accordion.Body>
                    Changes depend on our booking and ticket
                    policies. Contact our support team for
                    assistance before your scheduled showtime.
                  </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item eventKey="4">
                  <Accordion.Header>
                    Can I cancel my booking and get a refund?
                  </Accordion.Header>
                  <Accordion.Body>
                    Refunds and cancellations are subject to
                    the LUMA Cinemas cancellation policy.
                    Please contact support for guidance.
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>

              <Button href="/faqs" className="gold-btn mt-4">
                VIEW ALL FAQs
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CONTACT SUPPORT */}
      <section className="contact-support section-space">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={7}>
              <p className="gold-text">WE'RE ALWAYS HAPPY TO HELP</p>
              <h2>Still Need Assistance?</h2>
              <p>
                Can't find the answer you're looking for?
                Our team is ready to help you resolve your
                booking concerns and make your cinema experience
                stress-free.
              </p>
            </Col>

            <Col lg={5}>
              <div className="support-contact-details">
                <p>
                  <i className="bi bi-telephone"></i>
                  <a href="tel:07045650572">07045650572</a>
                </p>

                <p>
                  <i className="bi bi-envelope"></i>
                  <a href="mailto:aremuayomide463@gmail.com">
                    Email Our Team
                  </a>
                </p>

                <Button href="/contactus" className="gold-btn w-100">
                  CONTACT US NOW
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

    </div>
    </>
  );
}

export default BookingAssistancePage;
