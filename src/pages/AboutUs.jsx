import React from 'react'
import PageBanner from '../Components/PageBanner'
import WhoWeAre from '../Components/about/WhoWeAre'
import OurStory from '../Components/about/OurStory'
import OurCommittmentToYou from '../Components/about/OurCommittmentToYou'
import WhatMakesUsDifferent from '../Components/about/WhatMakesUsDifferent'
import MissionVision from '../Components/about/MissionVision'


const AboutUs = () => {
  return (
   <div>

        <PageBanner 
        title="About Us" 
        subtitle="More than a brand, it's an experience."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOMT9ryjvpbycf06t20OwTP2fREDXVOIvaDyS128G0-w&s=10"

        />
          <WhoWeAre />
            <OurStory />
         
            <MissionVision />
             <OurCommittmentToYou />
          <WhatMakesUsDifferent />
          

        </div>
  
  )
}

export default AboutUs