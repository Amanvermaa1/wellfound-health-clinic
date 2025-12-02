import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import CategoryCards from './components/CategoryCards'
import BestSellers from './components/BestSellers'
import TrustBadges from './components/TrustBadges'
import CompanyInfo from './components/CompanyInfo'
import CharitableInitiatives from './components/CharitableInitiatives'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <CategoryCards />
      <BestSellers />
      <TrustBadges />
      <CompanyInfo />
      <CharitableInitiatives />
      <Testimonials />
      <Footer />
    </div>
  )
}

export default App
