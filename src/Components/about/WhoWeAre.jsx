import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'


const WhoWeAre = () => {
    
  return (
    
 <Container className='bg-white' fluid >
      <Row className='p-5 align-items-center'>
        <Col><img className='whoweare' src="/sam7.jpg" alt="" /></Col>
        <Col>
        <h2>Where Every Story Comes to Life</h2>
        <p>Welcome to LUMA Cinemas, a destination created for movie lovers who appreciate great entertainment, comfort, and unforgettable experiences. We believe that watching a movie should be more than just sitting in front of a screen; it should be an opportunity to escape reality, connect with stories, and create memories that last a lifetime.</p>

<p>At LUMA Cinemas, we are passionate about bringing the magic of cinema closer to everyone. Whether you enjoy action-packed adventures, romantic stories, thrilling mysteries, comedy, or family entertainment, we aim to provide an exciting movie experience for every audience.</p>
</Col>
      
      </Row>
    </Container>
  )
}

export default WhoWeAre