import React from 'react'
import Hero from '../components/Hero.jsx'
import Vibe from '../components/Vibe.jsx'
import SignatureDishes from '../components/SignatureDishes.jsx'
import WeekendNights from '../components/WeekendNights.jsx'
import BookTableForm from '../components/BookTableForm.jsx'

const Home = () => {
    return (
        <div>
            <Hero />
            <Vibe />
            <SignatureDishes />
            <WeekendNights />
            <BookTableForm />
        </div>
    )
}

export default Home
