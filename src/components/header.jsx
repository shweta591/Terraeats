import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

function Header() {
  return (
    
    <header className="navbar">
      <div className="logo">
        <img src="https://terraeat.theme.picode.in/assets/images/logo.png" alt="logo" />
      </div>

      <nav className="main-nav">
        <ul className="nav-links">

          {/* Home Dropdown */}
          <li className="home-drop">
            <a href="#">Home<span className="arrow">&#9662;</span></a>
            <ul className="home-menu-box">
              <li><a href="/">Home One</a></li>
              <li><a href="/">Home Two</a></li>
              <li><a href="/">Home Three</a></li>
              <li><a href="/">Home Four</a></li>
              <li><a href="/">Home Five</a></li>
            </ul>
          </li>

          {/* Pages Dropdown */}
          <li className="dropdown">
            <a href="#">Pages <span className="arrow">&#9662;</span></a>

            <div className="dropdown-menu">

              <div className="col">
                <h3>Company & Services</h3>
                <a href="/about"><i>🏢</i> About Us</a>
                <a href="/about"><i>🛠</i> Services</a>
                <a href="/about"><i>ℹ</i> Service Details</a>
                <a href="/about"><i>🖼</i> Portfolio</a>
                <a href="/about"><i>📄</i> Portfolio Details</a>
                <a href="/about"><i>👥</i> Team</a>
                <a href="/about"><i>📑</i> Team Details</a>
              </div>
 
              <div className="col">
                <h3>Business & Tools</h3>
                <a href="/about"><i>🏷</i> Pricing</a>
                <a href="/about"><i>🧮</i> Cost Calculator</a>
                <a href="/about"><i>💼</i> Career</a>
                <a href="/about"><i>🏬</i> Franchise</a>
                <a href="/about"><i>📚</i> Recipes</a>
                <a href="/about"><i>📘</i> Recipe Details</a>
                <a href="/about"><i>⏳</i> Our History</a>
                <a href="/about"><i>📅</i> Event List</a>
                <a href="/about"><i>🗂</i> Event Details</a>
              </div>

              <div className="col">
                <h3>AI Features</h3>
                <a href="/about"><i>🏥</i> AI Features</a>
                <a href="/about"><i>🍽</i> AI Meal Planning</a>
                <a href="/about"><i>📊</i> Smart Nutrition Analysis</a>
                <a href="/about"><i>💡</i> Personalized Recommendations</a>
                <a href="/about"><i>📸</i> Food Image Recognition</a>
                <a href="/about"><i>❤</i> AI Health Tracking</a>
                <a href="/about"><i>🧪</i> AI Recipe Generator</a>
              </div>

              <div className="col">
                <h3>User & Account</h3>
                <a href="/about"><i>🔌</i> Login</a>
                <a href="/about"><i>👤</i> Register</a>
                <a href="/about"><i>⚙</i> My Account</a>
                <a href="/about"><i>🔑</i> Reset Password</a>
                <a href="/about"><i>❓</i> Forgot Password</a>
                <a href="/about"><i>📅</i> Reservation</a>
                <a href="/about"><i>📊</i> Dashboard</a>
              </div>

              <div className="col">
                <h3>Utility & Other</h3>
                <a href="/about"><i>📍</i> Location</a>
                <a href="/about"><i>🖼</i> Gallery</a>
                <a href="/about"><i>🏷</i> Special Offer</a>
                <a href="/about"><i>🔄</i> Return & Refund Policy</a>
                <a href="/about"><i>❔</i> FAQ</a>
                <a href="/about"><i>⚠</i> 404 Page</a>
                <a href="/about"><i>⛔</i> 403 Page</a>
                <a href="/about"><i>⏳</i> Coming Soon</a>
                <a href="/about"><i>🛠</i> Maintenance</a>
              </div>

            </div>
          </li>

          {/* Products Mega Menu */}
      
         <li className="dropdown product-dropdown">
  <a href="/product" className="nav-link">Products <span className="arrow">&#9662;</span></a>

  <div className="dropdown-menu product-menu">

    <div className="col">
      <h3>Products</h3>
      <a href="/product"><i>📦</i> Product</a>
      <a href="/product"><i>ℹ</i> Product Details</a>
      <a href="/product"><i>🗂</i> Product Comparison</a>
      <a href="/product"><i>📄</i> Standard Product</a>
      <a href="/product"><i>⚙</i> Variable Product</a>
    </div>

    <div className="col">
      <h3>Menus</h3>
      <a href="/product"><i>🍽</i> Classic Menu</a>
      <a href="/product"><i>⭐</i> Features Menu</a>
      <a href="/product"><i>👑</i> Our Special Menu</a>
      <a href="/product"><i>🎯</i> Offers</a>
    </div>

    <div className="col">
      <h3>Shopping</h3>
      <a href="/product"><i>🛒</i> Cart</a>
      <a href="/product"><i>💳</i> Checkout</a>
      <a href="/product"><i>✔</i> Payment Status</a>
      <a href="/product"><i>❌</i> Payment Failed</a>
      <a href="/product"><i>❤</i> Wishlist</a>
      <a href="/product"><i>🚚</i> Order Tracking</a>
    </div>

  </div>
</li>


      {/* Blog Menu */}
          <li className="blog-drop">
            <a href="#">Blog<span className="arrow">&#9662;</span></a>
            <ul className="blog-menu-box">
              <li><a href="/blog">Two Column</a></li>
              <li><a href="/blog">Three Column</a></li>
              <li><a href="/blog">Blog with Sidebar</a></li>
              <li><a href="/blog">Blog Details</a></li>
              <li><a href="/blog">Blog Details with Sidebar</a></li>
            </ul>
          </li>

          <li><a href="/contact">Contact</a></li>

        </ul>
      </nav>

      <a href="/contact" className="btn">Get Started</a>
    </header>
  );
}

export default Header;


  

