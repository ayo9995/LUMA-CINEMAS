import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'


const OurStory = () => {
  return (
<Container className='bg-black text-white' fluid >
      <Row className='p-5 align-items-center'>
        
        <Col>
        <h2>Our Story</h2>
       <p> LUMA Cinemas was built around a simple idea: to make every movie experience special. We understand the excitement of watching a highly anticipated movie, the joy of sharing laughter with friends, and the unforgettable feeling of experiencing a great story on the big screen.</p>

<p>Our goal is to create a welcoming cinema environment where individuals, families, and friends can come together to enjoy quality entertainment. We continue to embrace modern cinema experiences while maintaining our commitment to excellent service and customer satisfaction.</p>
</Col>
      <Col><img src="/sam2.jpg" alt="" /></Col>
      </Row>
    </Container>
  )
}

export default OurStory