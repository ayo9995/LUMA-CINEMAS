import React from 'react'
import { Container } from 'react-bootstrap'

const PageBanner = ({ title , subtitle , backgroundImage}) => {
  return (
    <div>
        
    <section className='page-banner' style={{backgroundImage: `linear-gradient( to right , #d4af377c , #000000e1 ), url(${backgroundImage})`}}>

<Container>
    <div>

        <p>LUMA CINEMAS</p>

        <h1>{title}</h1>
        <h5>{subtitle}</h5>

        <aside>
            Home
        </aside>
    </div>
</Container>
    </section>

    </div>
  )
}

export default PageBanner