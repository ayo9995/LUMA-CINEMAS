import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'

const MissionVision = () => {
  return (
    <Container className='bg-white text-black'style={{backgroundImage:
              'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("/sam6.png")',}} fluid>
      <Row className='p-5 align-items-stretch g-4'>

        <Col md={6}>
          <div className='mv-card d-flex align-items-start gap-3 h-100'>
            <div className='mv-icon'>🎯</div>
            <div>
              <h4 className='mv-title'>Our Mission</h4>
              <p className='mb-0'>
                To deliver exceptional luxury automotive experiences by combining
                quality, engineering, excellent customer service, and a welcoming
                environment where everyone can enjoy the magic of Mercedes-Benz.
              </p>
            </div>
          </div>
        </Col>

        <Col md={6}>
          <div className='mv-card d-flex align-items-start gap-3 h-100'>
            <div className='mv-icon'>👁️</div>
            <div>
              <h4 className='mv-title'>Our Vision</h4>
              <p className='mb-0'>
                To become a leading luxury destination known for outstanding
                performance, innovation, customer satisfaction, and a lasting
                connection with every driver.
              </p>
            </div>
          </div>
        </Col>

      </Row>
    </Container>
  )
}

export default MissionVision