import React from 'react'
import PageBanner from '../PageBanner'
import { Col, Container, Row } from 'react-bootstrap'

const WhatMakesUsDifferent = () => {
  return (
<Container className='bg-black text-white' fluid >
      <Row className='p-5 align-items-center'>
        
        <Col>
        <h2>What Makes Us Different</h2>
       <p> Thank you for choosing LUMA Cinemas, where entertainment meets unforgettable experiences. We invite you to explore our latest movie releases, discover exciting upcoming films, and immerse yourself in stories that inspire, entertain, and bring people together.</p>


</Col>
    <Col><img src="/sam5.jpg" alt="" /></Col>
      </Row>
    </Container>
  )
}

export default WhatMakesUsDifferent