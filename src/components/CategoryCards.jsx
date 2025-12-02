import React from 'react'
import './CategoryCards.css'

const categories = [
  {
    title: "Male Health",
    description: "Blends to help restore your alpha-male vigor, virility & vitality.",
    image: "https://static.codia.ai/image/2025-11-30/3zpUMYk0wS.png",
    bgColor: "#F8FAF3"
  },
  {
    title: "Diet & Fitness",
    description: "Get in the best shape with our healthy weight management formulas.",
    image: "https://static.codia.ai/image/2025-11-30/EpS7giPbcc.png",
    bgColor: "#EDF9F6"
  },
  {
    title: "Pain Relief",
    description: "Get back to active living with our pain relief & joint health support blends. Our supplements also aid nerve health, promoting relaxation and pain management without the side effects of traditional pain medication.",
    image: "https://static.codia.ai/image/2025-11-30/kd5CsfR9zj.png",
    bgColor: "#F8FAF3"
  },
  {
    title: "Blood & Heart",
    description: "Solutions aimed at optimizing & protecting cardiovascular health.",
    image: "https://static.codia.ai/image/2025-11-30/kB7MG48fH2.png",
    bgColor: "#EDF9F6"
  },
  {
    title: "Eyes & Ears",
    description: "Support hearing and vision health with our unique supplements.",
    image: "https://static.codia.ai/image/2025-11-30/sLF1YtXLD7.png",
    bgColor: "#F8FAF3"
  },
  {
    title: "General Wellness",
    description: "Enjoy holistic health, healing & wellness with our range of general supplements.",
    image: "https://static.codia.ai/image/2025-11-30/LZe6SumUF2.png",
    bgColor: "#EDF9F6"
  },
  {
    title: "Gut Health",
    description: "Feel clean from the inside out with our gut & digestive health support blends.",
    image: "https://static.codia.ai/image/2025-11-30/QWBoJ1BWHx.png",
    bgColor: "#F8FAF3"
  }
]

const CategoryCards = () => {
  return (
    <section className="category-cards section">
      <div className="container">
        <div className="categories-grid">
          {categories.map((category, index) => (
            <div 
              key={index} 
              className="category-card"
              style={{ backgroundColor: category.bgColor }}
            >
              <div className="category-content">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>
              <div className="category-image">
                <img src={category.image} alt={category.title} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategoryCards
