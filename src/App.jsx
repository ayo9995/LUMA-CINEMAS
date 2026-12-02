import React from 'react'
import { BrowserRouter , Routes , Route } from 'react-router-dom'
import Home from './pages/Home'
import NowShowingpage from './pages/NowShowingpage'
import ComingSoonPage from './pages/ComingSoonPage'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Cinemas from './pages/Cinemas'


import Login from './pages/Login'


import ContactUs from './pages/ContactUs'
import BookTickets from './pages/BookTickets'
import Bookings from './pages/Bookings'

import AboutUs from './pages/AboutUs'


import Partnerships from './pages/Partnerships'
import OurStory from './pages/OurStory'







import Community from './pages/Community'
import Careers from './pages/Careers'

import LuxuryLoungespage from './Components/luxurylounges/LuxuryLoungespage'

import AdvanceTickets from './Components/advancetickets/AdvanceTicketpages'
import FilmFestival from './Components/filmfestival/FilmFestival'
import SpecialEventsPage from './Components/specialevents/SpecialEventspage'
import GiftCards from './Components/giftcards/GiftCardspage'
import CurrentOffers from './Components/currentoffers/CurrentOfferspage'
import ImaxExperience from './Components/imaxexperience/ImaxExperiencepage'
import DoulbyCInemapage from './Components/doulbycInema/DoulbyCInemapage'
import DineinTheater from './Components/dineintheater/DineinTheaterpage'
import MyAccount from './Components/myaccount/MyAccount'
import LostFound from './Components/lostandfound/LostFound'
import Servicespage from './Components/services/Servicespage'
import HelpCenterpage from './Components/helpcenter/HelpCenterpage'
import FAQsPage from './Components/faqs/FAQsPage'
import BookingAssistancePage from './Components/bookingassistance/BookingAssistancePage'
import CancellationPolicypage from './Components/cancellationpolicy/CancellationPolicypage'



const App = () => {
  return (
    <BrowserRouter>
    <Header />
    <Routes>
<Route  path='/' element={<Home />} />
<Route  path='/nowshowing' element={< NowShowingpage />} />
<Route  path='/comingsoon' element={<ComingSoonPage/>} />
<Route  path='/cinemas' element={<Cinemas/>} />
<Route  path='/aboutus' element={<AboutUs/>} />

<Route  path='/myaccount' element={<MyAccount/>} />
<Route  path='/login' element={<Login/>} />
<Route  path='/helpcenter' element={<HelpCenterpage/>} />
<Route  path='/faqs' element={<FAQsPage/>} />
<Route  path='/contactus' element={<ContactUs/>} />
<Route  path='/booktickets' element={<BookTickets/>} />
<Route  path='/bookings' element={<Bookings/>} />
<Route  path='/bookingassistance' element={<BookingAssistancePage/>} />
<Route  path='/specialevents' element={<SpecialEventsPage/>} />

<Route  path='/partnership' element={<Partnerships/>} />
<Route  path='/ourstory' element={<OurStory/>} />
<Route  path='/luxurylounges' element={<LuxuryLoungespage/>} />
<Route  path='/lostfound' element={<LostFound/>} />
<Route  path='/imaxexperience' element={<ImaxExperience />} />
<Route  path='/giftcards' element={<GiftCards/>} />
<Route  path='/filmfestival' element={<FilmFestival/>} />
<Route  path='/doulbycinemas' element={<DoulbyCInemapage/>} />
<Route  path='/dineintheater' element={<DineinTheater/>} />
<Route  path='/currentoffers' element={<CurrentOffers/>} />
<Route  path='/community' element={<Community/>} />
<Route  path='/careers' element={<Careers/>} />
<Route  path='/cancellationpolicy' element={<CancellationPolicypage/>} />
<Route  path='/advancetickets' element={<AdvanceTickets/>} />
<Route  path='/services' element={<Servicespage />} />

    </Routes>
    <Footer />
    </BrowserRouter>
  )
}

export default App