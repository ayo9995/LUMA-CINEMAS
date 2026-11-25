import React from 'react'
import { BrowserRouter , Routes , Route } from 'react-router-dom'
import Home from './pages/Home'
import NowShowingpage from './pages/NowShowingpage'
import ComingSoonPage from './pages/ComingSoonPage'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Cinemas from './pages/Cinemas'
import Showtimes from './pages/Showtimes'
import MyAccount from './pages/MyAccount'
import Login from './pages/Login'
import HelpCenter from './pages/HelpCenter'
import FAQs from './pages/FAQs'
import ContactUs from './pages/ContactUs'
import BookTickets from './pages/BookTickets'
import Bookings from './pages/Bookings'
import BookingAssistance from './pages/BookingAssistance'
import AboutUs from './pages/AboutUs'
import SpecialEvents from './pages/SpecialEvents'
import PressMedia from './pages/PressMedia'
import Partnerships from './pages/Partnerships'
import OurStory from './pages/OurStory'
import LuxuryLounges from './pages/LuxuryLounges'
import LostFound from './pages/LostFound'
import ImaxExperience from './pages/ImaxExperience'
import GiftCards from './pages/GiftCards'
import FilmFestival from './pages/FilmFestival'
import DoulbyCInema from './pages/DoulbyCInema'
import DineinTheatre from './pages/DineinTheatre'
import CurrentOffers from './pages/CurrentOffers'
import Community from './pages/Community'
import Careers from './pages/Careers'
import CancellationPolicy from './pages/CancellationPolicy'
import AdvanceTickets from './pages/AdvanceTickets'
import Services from './pages/Services'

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
<Route  path='/showtimes' element={<Showtimes/>} />
<Route  path='/myaccount' element={<MyAccount/>} />
<Route  path='/login' element={<Login/>} />
<Route  path='/helpcenter' element={<HelpCenter/>} />
<Route  path='/faqs' element={<FAQs/>} />
<Route  path='/contactus' element={<ContactUs/>} />
<Route  path='/booktickets' element={<BookTickets/>} />
<Route  path='/bookings' element={<Bookings/>} />
<Route  path='/bookingassistance' element={<BookingAssistance/>} />
<Route  path='/specialevents' element={<SpecialEvents/>} />
<Route  path='/pressmedia' element={<PressMedia/>} />
<Route  path='/partnership' element={<Partnerships/>} />
<Route  path='/ourstory' element={<OurStory/>} />
<Route  path='/luxurylounges' element={<LuxuryLounges/>} />
<Route  path='/lostfound' element={<LostFound/>} />
<Route  path='/imaxexperience' element={<ImaxExperience/>} />
<Route  path='/giftcards' element={<GiftCards/>} />
<Route  path='/filmfestival' element={<FilmFestival/>} />
<Route  path='/doulbycinemas' element={<DoulbyCInema/>} />
<Route  path='/dineintheater' element={<DineinTheatre/>} />
<Route  path='/currentoffers' element={<CurrentOffers/>} />
<Route  path='/community' element={<Community/>} />
<Route  path='/careers' element={<Careers/>} />
<Route  path='/cancellationpolicy' element={<CancellationPolicy/>} />
<Route  path='/advancetickets' element={<AdvanceTickets/>} />
<Route  path='/services' element={<Services/>} />

    </Routes>
    <Footer />
    </BrowserRouter>
  )
}

export default App