import React from 'react'

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Button, Nav } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
const Footer = () => {
  return (
<footer className='bg-black text-white' style={{ padding: '3rem 4rem' }}>
  <Container fluid>
      <Row>
        <Col>
        <img src={'Luma bg 2.png'} alt="" />
        <p><h3>LUMA-CINEMAS WHERE EVERYONE HAS A STORY TO TELL</h3>
        
        
Luma Cinemas is dedicated to
bringing you the ultimate cinematic
experience, featuring cutting-edge
projection, luxurious seating, and
unforgettable storytelling..</p>
        </Col>
        <Col><h5>MOVIES</h5>
        <Nav>
        <Nav.Link href="/">All Movies</Nav.Link> 
        <Nav.Link href="/nowshowing">Now Showing </Nav.Link>
        <Nav.Link href="/comingsoon">Coming Soon</Nav.Link>
        <Nav.Link href="/advancetickets">Advance Tickets</Nav.Link>
        <Nav.Link href="/filmfestival">Film Festival</Nav.Link>
        <Nav.Link href="/specialevents">Special Events</Nav.Link>
        <Nav.Link href="/giftcards">Gift Cards</Nav.Link>
        </Nav>
        
        </Col>
       <Col><h5>EXPERIENCES</h5>
        <Nav>
        <Nav.Link href="/luxurylounges">Luxury Lounges</Nav.Link>
        <Nav.Link href="/imaxexperience">IMAX@Experience</Nav.Link>
        <Nav.Link href="/currentoffers">Current Offers</Nav.Link>
        <Nav.Link href="/doulbycinemas">Doulby CInema</Nav.Link>
        <Nav.Link href="/dineintheater">Dine-in Theatre</Nav.Link>
        <Nav.Link href="/myaccount">My Account</Nav.Link>
        <Nav.Link href="/bookings">Bookings</Nav.Link>
        </Nav>
        
        </Col>
        <Col><h5>SUPPORT</h5>
        <Nav>
        <Nav.Link href="/helpcenter">Help Center</Nav.Link>
        <Nav.Link href="/faqs">FAQs</Nav.Link>
        <Nav.Link href="/bookingassistance">Booking Assistance</Nav.Link>
        <Nav.Link href="/cancellationpolicy">Cancellation Policy</Nav.Link>
        <Nav.Link href="/lostfound">Lost&Found</Nav.Link>
      

      </Nav>
        
        </Col>
        
         <Col><h5>FOLLOW</h5>
        <Nav>
        <Nav.Link href="https://www.facebook.com" target='_blank'>Facebook</Nav.Link>
        <Nav.Link href="https://www.instagram.com/accounts/login" target='_blank'>Instagram</Nav.Link>
  
        <Nav.Link href="https://x.com/?lang=en" target='_blank'>X (twitter)</Nav.Link>
        <Nav.Link href="https://www.youtube.com" target='_blank'>Youtube</Nav.Link>
        
    
        </Nav>
        
        </Col>
      
      </Row>

      <Row className='border-top border-secondary mt-3 py-4'>
         <Col>
         <h5>Stay updated with Luma-CInemas</h5>
         <p>Get the latest Movie collections, latest Movies just for you and New brand new movie updates.</p>
         </Col>
         <Col>
         <Form>
      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" placeholder="name@example.com" />
      </Form.Group>
    

<Button type='button' style={{backgroundcolor: "grey",color:'black',whitespace: 'nowrap'}}>SUBSRCIBE</Button>
    </Form>
         </Col>
         
  
      </Row>
      <Row className='border-top border-secondary mt-3 py-4'>
        <Col>
        <Container fluid>
            <p className="small text-secondary mb-4">
                    &copy; {new Date().getFullYear()} LUMA Cinemas. All Rights Reserved.
                  </p>
                  <div className="d-flex justify-content-center gap-3 mb-3">
                    <a href="#instagram" className="social-icon" aria-label="Instagram">
                      <i className="bi bi-instagram"></i>
                    </a>
                    <a href="#facebook" className="social-icon" aria-label="Facebook">
                      <i className="bi bi-facebook"></i>
                    </a>
                    <a href="#twitter" className="social-icon" aria-label="Twitter">
                      <i className="bi bi-twitter-x"></i>
                    </a>
                    <a href="#youtube" className="social-icon" aria-label="YouTube">
                      <i className="bi bi-youtube"></i>
                    </a>
                  </div>
                
                </Container>
        
        
        </Col>
      </Row>
    </Container>

    </footer>
  );
}

export default Footer;