import React from 'react'
import PageBanner from '../Components/PageBanner'
import BookingsPage from '../Components/booknow/Bookingspage'

const Bookings = () => {
  return (
    <div>
        <PageBanner
        title="Bookings" 
        subtitle="Your Next Movie Experience Starts Here"
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThge2vI_rM-4fEFLuqUWvh2JyWAFQ6eGD6XOU0OmbysQ&s"
        />
      <BookingsPage />
    </div>
  )
}

export default Bookings