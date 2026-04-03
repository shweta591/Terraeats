import React from "react";
import Header from "../components/header";
import Footer from "../components/footer";

// Import images
import veg1 from "../assets/7.png";
import veg2 from "../assets/10.png";
import veg3 from "../assets/11.png";
import veg4 from "../assets/6.png";
import leaf3 from "../assets/leaf3.png";

import img1 from "../assets/Screenshot 2025-12-04 172024.png";
import img2 from "../assets/Screenshot 2025-12-04 172038.png";
import img3 from "../assets/Screenshot 2025-12-04 172047.png";
import img4 from "../assets/Screenshot 2025-12-04 172056.png";

import qualityMedal from "../assets/quality-medal.png";
import varied from "../assets/varied.png";
import chef from "../assets/chef.png";

import "../styles/style.css";

const About = () => {
  return (
    <div>
      <Header />

      <section className="about-banner">
        <div className="banner-content">
          <h1>About Us</h1>
          <p className="breadcrumb">
            <span className="active">Home</span>
            <span className="divider">|</span>
            <span>About Us</span>
          </p>
        </div>

        <img src={veg1} className="veg veg1" alt="veg1" />
        <img src={veg2} className="veg veg2" alt="veg2" />
        <img src={veg3} className="veg veg3" alt="veg3" />
        <img src={veg4} className="veg veg4" alt="veg4" />
        <img src={leaf3} className="veg veg5" alt="leaf3" />
      </section>

      <section className="mission-section">
        <div className="left-box">
          <div className="img-grid">
            <img src={img1} alt="mission1" />
            <img src={img2} alt="mission2" />
            <img src={img3} alt="mission3" />
            <img src={img4} alt="mission4" />
          </div>
          <div className="exp-box">
            <h2>20+</h2>
            <p>Year Of Experience</p>
          </div>
        </div>

        <div className="right-box">
          <p className="mission-title">OUR MISSION</p>
          <h1>
            We help you prevent <span className="highlight">disease</span>
            with food as <span className="highlight">daily</span> medicine.
          </h1>
          <p className="desc">
            Every salad is a proactive choice: sourced within hours of harvest, 
            balanced by nutritionists, and delivered ready to fuel your day without compromise.
          </p>
          <p className="desc">
            Packed with nutrient-rich ingredients, our salads are designed to 
            fortify your immune system and promote overall well-being.
          </p>

          <div className="services">
            <div className="service-box">Nutritionist consultations</div>
            <div className="service-box">Express healthy delivery</div>
            <div className="service-box">Subscription meal plans</div>
            <div className="service-box">Bespoke client programs</div>
          </div>

          <div className="buttons">
            <a href="/contact">
              <button className="btn-primary">Get Started</button>
            </a>
            <a href="blog">
              <button className="btn-outline">Our Story</button>
            </a>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stat-box">
          <div className="circle">15+</div>
          <p>Different dishes on our menu</p>
        </div>
        <div className="divider"></div>
        <div className="stat-box">
          <div className="circle">10+</div>
          <p>Professional chefs constantly cook</p>
        </div>
        <div className="divider"></div>
        <div className="stat-box">
          <div className="circle">4+</div>
          <p>Couriers delivering food daily</p>
        </div>
      </section>

      <section className="hero-wrapper">
        <div className="hero-left">
          <p className="offer-text">SAVE UP TO 25%</p>
          <h1 className="main-heading">Healthy food with 25% discount</h1>
          <p className="main-desc">
            We’re delighted to offer a 25% discount on our nutritious menu.
            Treat yourself to a culinary journey where flavor meets wellness,
            and every bite is a step towards a healthier you.
          </p>

          <div className="info-card">
            <img src={qualityMedal} className="info-icon" alt="quality" />
            <div>
              <h3>Highest quality</h3>
              <p>Unrivaled dining experience by upholding standards</p>
            </div>
          </div>

          <div className="info-card">
            <img src={varied} className="info-icon" alt="variety" />
            <div>
              <h3>Seasonal variety</h3>
              <p>Our artisans meticulously select rotating produce</p>
            </div>
          </div>

          <a href="/product">
            <button className="btn-order-now">Order Now</button>
          </a>
        </div>

        <div className="hero-right">
          <img src={chef} alt="Chef" />
        </div>
      </section>

      <section className="newsletter-box">
        <div className="newsletter-content">
          <h2>
            Sign Up To Get Updates & News
            <br /> About Us.
          </h2>
          <div className="newsletter-form">
            <input type="text" placeholder="Placeholder" />
            <button>Subscribe</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
