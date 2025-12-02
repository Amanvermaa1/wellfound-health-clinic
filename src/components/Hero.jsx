import React from 'react'
import './Hero.css'

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Health Desk Clinic: All Natural Supplements</h1>
            <p>Health Care Desk is the premier choice for those seeking wellness through wholesome, superfood-enriched formulas that actually work. Our all-natural, organic health supplements are designed to give your body what it needs to thrive and optimize your health each day!</p>
            <button className="btn btn-primary hero-btn">Shop Now</button>
          </div>
          <div className="hero-image">
            <img src="https://static.codia.ai/image/2025-11-30/8nup4GJZSx.png" alt="Natural Supplements" />
          </div>
        </div>
      </div>
      <div className="hero-title-section">
        <div className="container">
          <h2 className="hero-main-title">Nutrition Solutions for Your Complete Well-Being</h2>
        </div>
      </div>
    </section>
  )
}

export default Hero
