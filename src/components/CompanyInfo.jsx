import React from 'react'
import './CompanyInfo.css'

const CompanyInfo = () => {
  return (
    <section className="company-info section">
      <div className="container">
        <div className="company-header">
          <h2>Health Care Desk The Future Of Smart Health</h2>
          <p>At Health Care Desk, we are committed to producing supplements that harness the power of all-natural superfoods. Our products help support the body's natural processes, improving our customers' quality of life.</p>
        </div>

        <div className="info-sections">
          <div className="info-section">
            <div className="info-image">
              <img src="https://static.codia.ai/image/2025-11-30/uUbkckzyQt.png" alt="Natural Components" />
            </div>
            <div className="info-content">
              <h3>100% Natural Components</h3>
              <h4>Nature-Powered Wellness You Can Trust</h4>
              <p>We harness the goodness of nature to create supplements enriched with premium, research-backed superfood extracts. Each formula is carefully crafted to promote overall vitality and deliver proven health benefits. At Health Desk Care, we uphold the highest standards of quality, safety, and regulatory compliance, ensuring every product you choose is both effective and trustworthy.</p>
              <button className="btn btn-outline">Learn More</button>
            </div>
          </div>

          <div className="info-section reverse">
            <div className="info-content">
              <h3>Research-Backed Formulations</h3>
              <h4>Formulated with Clinically Tested Ingredients</h4>
              <p>We combine the expertise of our physicians with the latest health data and medical research, ensuring every supplement is thoughtfully formulated for maximum benefit.</p>
              <button className="btn btn-outline">Learn More</button>
            </div>
            <div className="info-image">
              <img src="https://static.codia.ai/image/2025-11-30/pUGUpjWGX2.png" alt="Research-Backed" />
            </div>
          </div>

          <div className="info-section">
            <div className="info-image">
              <img src="https://static.codia.ai/image/2025-11-30/8yLRX6q0A9.png" alt="Eco-Conscious" />
            </div>
            <div className="info-content">
              <h3>Eco-Conscious Manufacturing</h3>
              <h4>Sustainable from Source to Shelf</h4>
              <p>Our supplements are crafted in certified facilities that meet and exceed industry standards — ensuring exceptional quality while minimizing environmental impact. Through eco-friendly processes and a commitment to reducing our carbon footprint, we create wellness solutions that are as good for the planet as they are for you.</p>
              <button className="btn btn-outline">Learn More</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CompanyInfo
