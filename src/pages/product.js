import React from 'react';
import Header from '../components/header';
import Footer from '../components/footer';
import veg1 from '../assets/7.png';
import veg2 from '../assets/10.png';
import veg3 from '../assets/11.png';
import veg4 from '../assets/6.png';
import leaf3 from '../assets/leaf3.png';
import product1 from '../assets/product1.png';
import product2 from '../assets/product2.png';
import product3 from '../assets/product3.png';
import product4 from '../assets/product4.png';
import product5 from '../assets/product5.png';
import product6 from '../assets/product6.png';
import product7 from '../assets/product7.png';
import product8 from '../assets/product8.png';

function Product() {
  return (
    <>
    <Header/>
      <section className="product-header">
        <div className="ph-content">
          <h1>Product</h1>
          <div className="bread">
            <a href="#">Home</a> <span>|</span> <p>Product</p>
          </div>
        </div>
        <img src={veg1} className="veg veg1" alt="" />
        <img src={veg2} className="veg veg2" alt="" />
        <img src={veg3} className="veg veg3" alt="" />
        <img src={veg4} className="veg veg4" alt="" />
        <img src={leaf3} className="veg veg5" alt="" />
      </section>

      <section>
        <div className="products-container">

          {[product1, product2, product3, product4, product5, product6, product7, product8,product1].map((img, index) => (
            <div className="product-card" key={index}>
              <div className="top-img">
                <img src={img} alt={`Product ${index + 1}`} />
              </div>
              <span className="rating"><i>⭐</i> 4.5</span>
              <h3>Product Title</h3>
              <p>Product description goes here for product {index + 1}.</p>
              <div className="bottom-row">
                <span className="price">$4.00</span>
                <button className="add-btn">+</button>
              </div>
            </div>
          ))}
        </div>

        {/* <div className="pagination">
          <button className="page-btn prev">&lt;</button>
          <button className="page-btn active">1</button>
          <button className="page-btn">2</button>
          <button className="page-btn next">&gt;</button>
        </div> */}
      </section>
      <Footer/>
    </>
  );
}

export default Product;
