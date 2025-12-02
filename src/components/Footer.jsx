import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Have a Question?</h3>
              <p>Check out our FAQs where we answer the most commonly asked questions</p>
              <button className="btn btn-outline">Read FAQs</button>
            </div>
            
            <div className="footer-section">
              <h3>Connect With Us</h3>
              <p>Enjoy free shipping for all orders.</p>
              <p className="phone">1-800-822-7777</p>
            </div>
            
            <div className="footer-section">
              <h3>We're Social</h3>
              <p>Like us, love us, follow us!</p>
              <div className="social-links">
                <div className="social-icon facebook">
                  <svg width="17" height="32" viewBox="0 0 17 32" fill="none">
                    <path d="M11.5 5.5H14V0H9.5C6.5 0 4 2.5 4 5.5V8H0V13.5H4V32H9.5V13.5H14L15 8H9.5V6C9.5 5.5 10 5.5 11.5 5.5Z" fill="white"/>
                  </svg>
                </div>
                <div className="social-icon twitter">
                  <svg width="24" height="19" viewBox="0 0 24 19" fill="none">
                    <path d="M23.5 2.5C22.5 3 21.5 3.5 20.5 3.5C21.5 3 22 2 22.5 1C21.5 1.5 20.5 2 19 2C18 1 16.5 0.5 15 0.5C12 0.5 9.5 3 9.5 6C9.5 6.5 9.5 7 9.5 7.5C6 7.5 3 5.5 1 2.5C0.5 3.5 0.5 4.5 0.5 5.5C0.5 7.5 1.5 9 3 10C2.5 10 1.5 9.5 1 9C1 11.5 3 13.5 5.5 14C5 14 4.5 14 4 14C3.5 14 3 14 2.5 13.5C3 15.5 5 17 7.5 17C5.5 18.5 3 19 0.5 19C8 22.5 17 18.5 17 6.5V6C18 5.5 19 4.5 19.5 3.5C18.5 4 17 4.5 15.5 4.5C17 3.5 18 2.5 18.5 1.5C17.5 2 16.5 2.5 15.5 2.5C14.5 1.5 13 0.5 11.5 0.5C8.5 0.5 6 3 6 6C6 6.5 6 7 6 7.5C3.5 7.5 1.5 6 0.5 4C0 5 0 6 0 7C0 9 1 10.5 2.5 11.5C2 11.5 1.5 11 1 10.5C1 13 3 15 5.5 15.5C5 15.5 4.5 15.5 4 15.5C3.5 15.5 3 15.5 2.5 15C3 17 5 18.5 7.5 18.5C5.5 20 3 20.5 0.5 20.5C8 24 17 20 17 7.5V7C18 6.5 19 5.5 19.5 4.5C18.5 5 17 5.5 15.5 5.5C17 4.5 18 3.5 18.5 2.5Z" fill="white"/>
                  </svg>
                </div>
                <div className="social-icon telegram">
                  <svg width="22" height="18" viewBox="0 0 22 18" fill="none">
                    <path d="M21.5 1L18 16.5L1 9L21.5 1Z" fill="white"/>
                  </svg>
                </div>
                <div className="social-icon linkedin">
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                    <path d="M5 8H1V21H5V8ZM3 6C4 6 5 5 5 4C5 3 4 2 3 2C2 2 1 3 1 4C1 5 2 6 3 6ZM16 8H12V21H16V14.5C16 11.5 20 11 20 14.5V21H24V13C24 7 18 7.5 16 10V8Z" fill="white"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="newsletter">
        <div className="container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h3>Let's Grow Together</h3>
              <p>We'll keep it simple. Only the news and updates you need.</p>
            </div>
            <div className="newsletter-form">
              <input type="email" placeholder="Please Enter Your Email" />
              <button className="btn btn-primary">Submit</button>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <div className="footer-info">
              <img src="https://static.codia.ai/image/2025-11-30/r51CJ1yi3U.png" alt="Health Desk Clinic" className="footer-logo" />
              <div className="contact-info">
                <p>Address: 7823 Red Oak Trail, Austin, TX, 78745, United States</p>
                <p>Phone: (512) 555-2376</p>
                <p>Email: Ereforce@outlook.com</p>
              </div>
            </div>
            
            <div className="footer-products">
              <h4>Our Products</h4>
              <div className="product-columns">
                <div className="product-column">
                  <ul>
                    <li>Vita Renew</li>
                    <li>Testobites</li>
                    <li>Audizen</li>
                    <li>Nerve Flow</li>
                    <li>Uro flow</li>
                  </ul>
                </div>
                <div className="product-column">
                  <ul>
                    <li>Vita Renew</li>
                    <li>Testobites</li>
                    <li>Audizen</li>
                    <li>Nerve Flow</li>
                    <li>Memof</li>
                  </ul>
                </div>
                <div className="product-column">
                  <ul>
                    <li>Vita Renew</li>
                    <li>Testobites</li>
                    <li>Audizen</li>
                    <li>Nerve Flow</li>
                    <li>Derma care</li>
                  </ul>
                </div>
                <div className="product-column">
                  <ul>
                    <li>Vita Renew</li>
                    <li>Testobites</li>
                    <li>Audizen</li>
                    <li>Nerve Flow</li>
                    <li>TestoZen</li>
                  </ul>
                </div>
                <div className="product-column">
                  <ul>
                    <li>Vita Renew</li>
                    <li>Testobites</li>
                    <li>Audizen</li>
                    <li>Nerve Flow</li>
                    <li>True Fem</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-legal">
        <div className="container">
          <div className="legal-content">
            <div className="disclaimer">
              <p>These statements have not been evaluated by the Food and Drug Administration.</p>
              <p>These products are not intended to diagnose, treat, cure or prevent any disease. Individual results may vary.</p>
            </div>
            <div className="copyright">
              <p>© 2025, Health Desk Clinic. All Rights Reserved.</p>
            </div>
            <div className="legal-links">
              <a href="#terms">Terms And Conditions</a>
              <span>|</span>
              <a href="#privacy">Privacy Policy</a>
              <span>|</span>
              <a href="#contact">Contact Us</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
