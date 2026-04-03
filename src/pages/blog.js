import React from "react";
import Header from "../components/header";
import Footer from "../components/footer";


import veg1 from "../assets/7.png";
import veg2 from "../assets/10.png";
import veg3 from "../assets/11.png";
import veg4 from "../assets/6.png";
import leaf3 from "../assets/leaf3.png";

import blog1 from "../assets/blog1.jpg";
import blog2 from "../assets/blog2.jpg";
import blog3 from "../assets/blog3.jpg";
import blog4 from "../assets/blog4.jpg";
import blog5 from "../assets/blog5.jpg";
import blog6 from "../assets/blog6.jpg";
import blog7 from "../assets/blog7.jpg";
import blog8 from "../assets/blog8.jpg";

import "../styles/style.css";

const Blog = () => {
  const blogPosts = [
    { img: blog1, day: "21", month: "Dec", category: "Protein", title: "Classic French Tuna Nicoise Salad with Dijon", desc: "Transport your taste buds to the streets of Paris with TerraEats’ Classic French Tuna Nicoise Salad. The culinary masterpiece captures the essence of Parisian elegance." },
    { img: blog2, day: "15", month: "Dec", category: "Protein", title: "Low Sodium Turkey Burrito Salad Bowl", desc: "Indulge in a savory sensation with our harmonious Bold flavors meet nutritional wellness at TerraEats…" },
    { img: blog3, day: "25", month: "Nov", category: "Protein", title: "Shredded Brussels Sprouts Salad", desc: "Experience the peak of well-grown goodness with TerraEats’ Shredded Brussels Sprouts Salad…" },
    { img: blog4, day: "05", month: "Nov", category: "Protein", title: "Summertime Strawberry Feta and Mint Salad", desc: "Indulge in the vibrant flavors of summer with TerraEats’ Summertime Strawberry Feta and Mint Salad…" },
    { img: blog5, day: "23", month: "Oct", category: "Protein", title: "Roasted Butternut Squash Salad", desc: "Welcome the fall season with TerraEats’ Roasted Butternut Squash Salad…" },
    { img: blog6, day: "10", month: "Oct", category: "Protein", title: "Vegan Cucumber and Chickpea Salad", desc: "Discover the delicious world of plant-powered goodness with TerraEats’ Vegan Cucumber Chickpea Salad…" },
    { img: blog7, day: "28", month: "Sep", category: "Protein", title: "Pomegranate & Apple Green Christmas Salad", desc: "Brighten up the festive season with TerraEats’ Pomegranate & Apple Salad…" },
    { img: blog8, day: "12", month: "Sep", category: "Protein", title: "Broccoli Cauliflower Salad with Almonds", desc: "Experience the perfect blend of fresh broccoli, cauliflower, and crunchy almonds…" },
  ];

  return (
    <div>
      <Header />

      <section className="product-header">
        <div className="ph-content">
          <h1>Blog</h1>
          <div className="bread">
            <a href="#">Home</a>
            <span>|</span>
            <p>Blog</p>
          </div>
        </div>
        <img src={veg1} className="veg veg1" alt="veg1" />
        <img src={veg2} className="veg veg2" alt="veg2" />
        <img src={veg3} className="veg veg3" alt="veg3" />
        <img src={veg4} className="veg veg4" alt="veg4" />
        <img src={leaf3} className="veg veg5" alt="leaf3" />
      </section>

      <section>
        <div className="page">
          <div className="header-section">
            <span className="mini-badge">JOURNAL</span>
            <h1>Fresh drops from the TerraEats kitchen</h1>
            <p className="subtitle">
              Seasonal menus, science-backed nutrition, and chef notes crafted for your wellness routine.
            </p>
          </div>

          <div className="grid">
            {blogPosts.map((post, index) => (
              <div className="card" key={index}>
                <div className="card-img">
                  <img src={post.img} alt={post.title} />
                  <div className="date-badge">
                    <span className="day">{post.day}</span>
                    <span className="month">{post.month}</span>
                  </div>
                </div>
                <div className="card-content">
                  <span className="chip">{post.category}</span>
                  <h2>{post.title}</h2>
                  <p>{post.desc}</p>
                  <a href="/blog">
                  <button className="btn">Read more</button>
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="pagination">
            <button className="page-btn prev">&lt;</button>
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn next">&gt;</button>
          </div>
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

export default Blog;
