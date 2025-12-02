import React from 'react'
import './BestSellers.css'

const products = [
  {
    name: "Dent Pure",
    image: "https://static.codia.ai/image/2025-11-30/VhYF5vr6b8.png",
    rating: 5
  },
  {
    name: "True Fem",
    image: "https://static.codia.ai/image/2025-11-30/M2ycnrfHaW.png",
    rating: 5
  },
  {
    name: "Vita Renew",
    image: "https://static.codia.ai/image/2025-11-30/8vEz7CBCin.png",
    rating: 5
  },
  {
    name: "ProstaZen",
    image: "https://static.codia.ai/image/2025-11-30/5WFUyYetM6.png",
    rating: 5
  },
  {
    name: "Nerve Freedom",
    image: "https://static.codia.ai/image/2025-11-30/FBJO0SWvVe.png",
    rating: 5
  }
]

const BestSellers = () => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index} className={`star ${index < rating ? 'filled' : ''}`}>★</span>
    ))
  }

  return (
    <section className="best-sellers section">
      <div className="container">
        <div className="section-header">
          <h2>Our Best Sellers</h2>
          <p>Formulated with science-backed all-natural ingredients, our unique supplements support holistic health, healing & wellness.</p>
        </div>
        
        <div className="features-list">
          <div className="feature">Results-Driven</div>
          <div className="feature">All-Natural</div>
          <div className="feature">Non-GMO</div>
          <div className="feature">Cruelty-Free</div>
        </div>

        <div className="products-grid">
          {products.map((product, index) => (
            <div key={index} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <div className="rating">
                  {renderStars(product.rating)}
                </div>
                <button className="btn btn-outline">Shop Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BestSellers
