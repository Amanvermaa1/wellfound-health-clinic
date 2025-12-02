import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <header className="header">
      <nav className="navbar">
        <div className="container">
          <div className="nav-content">
            <div className="logo">
              <img src="https://static.codia.ai/image/2025-11-30/O5hb694PeC.png" alt="Health Desk Clinic" />
            </div>
            <ul className="nav-menu">
              <li><a href="#home">Home</a></li>
              <li><a href="#shop">Shop</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
            <div className="nav-cart">
              <img src="https://static.codia.ai/image/2025-11-30/YAatqU7Cca.png" alt="Cart" />
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
