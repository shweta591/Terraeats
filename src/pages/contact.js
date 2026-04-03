import React from 'react';
import Header from '../components/header';
import Footer from '../components/footer';
import veg1 from '../assets/7.png';
import veg2 from '../assets/10.png';
import veg3 from '../assets/11.png';
import veg4 from '../assets/6.png';
import leaf3 from '../assets/leaf3.png';

function Contact() {
  return (
    <>
    <Header/>
      <section className="product-header">
        <div className="ph-content">
          <h1>Contact</h1>
          <div className="bread">
            <a href="#">Home</a> <span>|</span> <p>Contact</p>
          </div>
        </div>
        <img src={veg1} className="veg veg1" alt="" />
        <img src={veg2} className="veg veg2" alt="" />
        <img src={veg3} className="veg veg3" alt="" />
        <img src={veg4} className="veg veg4" alt="" />
        <img src={leaf3} className="veg veg5" alt="" />
      </section>

      <section className="contact-section">
        <div className="contact-left">
          <span className="contact-badge">
            <span className="dot"></span> We're here 7 days a week
          </span>

          <h1 className="title">Let’s build your next health win together</h1>

          <p className="subtext">
            Reach out for custom meal plans, product questions, or partnership opportunities.
            A nutrition specialist will respond within one business day.
          </p>

          <div className="stats">
            <div className="stat-box">
              <p className="label">A V G . R E S P O N S E</p>
              <h2>4h</h2>
            </div>

            <div className="stat-box">
              <p className="label">C L I E N T S H E L P E D</p>
              <h2>12k+</h2>
            </div>

            <div className="stat-box">
              <p className="label">O F F I C E S</p>
              <h2>3 cities</h2>
            </div>
          </div>
        </div>

        <div className="contact-card">
          <h2 className="schedule-title">Studio Schedule</h2>

          <div className="schedule-row">
            <span>Monday – Friday</span>
            <span>08:00 – 18:00</span>
          </div>

          <div className="schedule-row">
            <span>Saturday</span>
            <span>08:00 – 16:00</span>
          </div>

          <div className="schedule-row">
            <span>Sunday</span>
            <span>Closed</span>
          </div>

          <h3 className="visit-title">Visit, call, or write</h3>

          <div className="contact-info">
            <div className="info-item">
              <span className="icon">📍</span>
              53 Main Street, 2nd Mountain, New York
            </div>
            <div className="info-item">
              <span className="icon">📞</span>
              +012 (345) 678 99
            </div>
            <div className="info-item">
              <span className="icon">✉️</span>
              support@terraeats.com
            </div>
          </div>
        </div>
      </section>
      <Footer/>
    </>
  );
}

export default Contact;
