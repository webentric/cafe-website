import { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Footer from './components/Footer.jsx'
import Menu from './pages/Menu/Menu.jsx'
import Events from './pages/Events/Events.jsx'
import Gallery from './pages/Gallery.jsx'

import AOS from "aos";
import "aos/dist/aos.css";
import Contact from './pages/Contact.jsx'
import ReservationConfirmed from './pages/ReservationConfirmed.jsx'



function App() {

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,       // animation fires only once per element
      offset: 60,       // trigger 60px before element enters viewport
    });
  }, []);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/menu' element={<Menu />} />
        <Route path='/events' element={<Events />} />
        <Route path='/gallery' element={<Gallery />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/reservation-confirmed' element={<ReservationConfirmed />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
