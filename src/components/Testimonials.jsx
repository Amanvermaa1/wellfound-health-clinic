import React from 'react'
import './Testimonials.css'

const testimonials = [
  {
    product: "TestoBites",
    image: "https://static.codia.ai/image/2025-11-30/f041g5GGt6.png",
    rating: 5,
    text: "TestoBites has been a game changer when it comes to my stamina and energy levels. I can truly feel a difference in my sex drive and virility as well. Highly recommended.",
    author: "Ryan R."
  },
  {
    product: "Vita Renew",
    image: "https://static.codia.ai/image/2025-11-30/zgzM3dGxSO.png",
    rating: 5,
    text: "My pain therapist recommended this product to me and I was surprised by how well it worked. I can see a marked improvement in my Skin Care.",
    author: "Jamie Fields"
  },
  {
    product: "Nerve Freedom",
    image: "https://static.codia.ai/image/2025-11-30/FBJO0SWvVe.png",
    rating: 5,
    text: "I have been an RN for 20 years and love helping people find solutions to their health issues.NF Product is the best natural product for neuropathy pain hands down.",
    author: "Anonymous"
  },
  {
    product: "Tinnitus 911",
    image: "https://static.codia.ai/image/2025-11-30/8kPzSaAukz.png",
    rating: 5,
    text: "With just over 3 weeks of use, I could feel the ringing in my ears come down drastically, helping me be more productive through the day & sleep better too.",
    author: "Jackson K."
  },
  {
    product: "Blood Pressure 911",
    image: "https://static.codia.ai/image/2025-11-30/yx6Zv0bJFb.png",
    rating: 5,
    text: "I have a family history of high blood pressure. I thought I was doomed. But your Blood Pressure 911 turned everything around for me. I'm now looking at 124/69 and feeling great!",
    author: "Conrad T"
  }
]

const Testimonials = () => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index} className={`star ${index < rating ? 'filled' : ''}`}>★</span>
    ))
  }

  return (
    <section className="testimonials section">
      <div className="container">
        <h2>Verified Customer Testimonials</h2>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-header">
                <div className="product-image">
                  <img src={testimonial.image} alt={testimonial.product} />
                </div>
                <div className="product-info">
                  <h3>{testimonial.product}</h3>
                  <div className="rating">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
              </div>
              <p className="testimonial-text">{testimonial.text}</p>
              <p className="testimonial-author">- {testimonial.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
