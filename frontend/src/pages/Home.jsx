import React from 'react'
import Hero from '../components/Hero.jsx'
import Vibe from '../components/Vibe.jsx'
import SignatureDishes from '../components/SignatureDishes.jsx'
import WeekendNights from '../components/WeekendNights.jsx'
import BookTableForm from '../components/BookTableForm.jsx'
import Testimonials from '../components/Testimonials.jsx'
import FindUs from '../components/FindUs.jsx'

const Home = () => {
    return (
        <div>
            <Hero />
            <Vibe />
            <SignatureDishes />
            <WeekendNights />
            <BookTableForm />
            <Testimonials />
            <FindUs />
        </div>
    )
}

export default Home
