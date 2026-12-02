import React from 'react'
import PageBanner from '../Components/PageBanner'
import ContactUsPage from '../Components/ContactUS/ContactUspages'

const ContactUs = () => {
  return (
    <div>
    
    <PageBanner
        title="Contact Us" 
        subtitle="Your Feedback Matters"
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuNmMFkk5sYR8FHrAP0iKoTOxfYfURKuhhRiX1NN9sNA&s=10"
        />
      
<ContactUsPage />
    </div>
  )
}

export default ContactUs