import React from 'react';
import logo from '../assets/logo.png';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <div className="logo">
            <img src={logo} alt="logo" />
            <span>TerraEats</span>
          </div>
          <p>Welcome to Green Eats, where every meal is a journey into wholesome indulgence.</p>
          <div className="social-icons">
            <a href="#">📘</a>
            <a href="#">🐦</a>
            <a href="#">💼</a>
            <a href="#">🏀</a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Link</h3>
          <a href="#">About Us</a>
          <a href="#">Portfolio</a>
          <a href="#">Help & FAQ's</a>
          <a href="#">Blog</a>
          <a href="#">Contact Us</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <div className="contact-item">
            <div className="icon">📍</div>
            <p>53 Main Street, 2nd Mountain 3rd Floor, New York</p>
          </div>
          <div className="contact-item">
            <div className="icon">📞</div>
            <p>+012 (345) 678 99</p>
          </div>
          <div className="contact-item">
            <div className="icon">✉️</div>
            <p>support@gmail.com</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Copyright © 2025. All Rights Reserved</p>
        <div className="bottom-links">
          <a href="#">Terms and Conditions</a> | <a href="#">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
