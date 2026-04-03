import Header from "../components/header";
import Footer from "../components/footer";

// Import all images
import foodBg from "../assets/food_bg.png";
import foodDisk from "../assets/food_disk.png";
import leaf3 from "../assets/leaf3.png";
import leaf from "../assets/leaf.png";
import leaf14 from "../assets/leaf14.png";
import abouts from "../assets/abouts.png";
import summer from "../assets/summer.png";
import fruit from "../assets/fruit.png";
import mexican from "../assets/mexican.png";
import asian from "../assets/asian.png";
import spring from "../assets/spring.png";
import winter from "../assets/winter.png";
import veg11 from "../assets/11.png";
import veg6 from "../assets/6.png";
import foodDisk2 from "../assets/food_disk2.png";
import veg10 from "../assets/10.png";
import veg7 from "../assets/7.png";
import titleLeaf from "../assets/title_leaf.png";
import nutrition from "../assets/nutrition.png";
import organic from "../assets/organic.png";
import premiumQuality from "../assets/premium_quality.png";
import naturalProduct from "../assets/natural_product.png";
import product6 from "../assets/product6.png";
import product5 from "../assets/product5.png";
import product3 from "../assets/product3.png";
import offer from "../assets/offer.png";
import profile from "../assets/profile.png";
import tomato from "../assets/tometo.png";
import reserveTable from "../assets/reserve_table.png";

export default function Home() {
  return (
    <>
      <Header />

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            <span className="green">Healthy</span> Salad <br />
            For Healthy <br />
            <span className="green">Health</span>
          </h1>

          <p>
            Indulge in the crisp goodness of our "Healthy Salad for Healthy Health," meticulously crafted
            to elevate your well-being.
          </p>

          <a href="/">
            <button className="btn">Get Started</button>
          </a>
          
        </div>

        <div className="hero-image">
          <img src={foodBg} className="pattern" alt="Food Background" />
          <img src={foodDisk} className="salad" alt="Salad" />
        </div>

        {/* Floating Leaves */}
        <img src={leaf3} className="leaf leaf1" alt="leaf1" />
        <img src={leaf} className="leaf leaf2" alt="leaf2" />
        <img src={leaf14} className="leaf leaf3" alt="leaf3" />
        <img src={leaf14} className="leaf leaf4" alt="leaf4" />
        <img src={leaf14} className="leaf leaf5" alt="leaf5" />
        <img src={leaf14} className="leaf leaf6" alt="leaf6" />
        <img src={leaf14} className="leaf leaf7" alt="leaf7" />
        <img src={leaf14} className="leaf leaf8" alt="leaf8" />
      </section>

      {/* STORY SECTION */}
      <section className="story-section">
        <div className="left-content">
          <p className="tag">OUR STORY</p>

          <h1>
            Food is an important part of a <br /> balanced lifestyle
          </h1>

          <p className="sub-text">
            We source directly from regenerative farms and prep in small batches.
          </p>

          <div className="info-grid">
            <div className="info-box">
              <p className="box-title">COLD CHAIN</p>
              <h2>48-hour harvest<br />window</h2>
              <p className="small">Freshness guarantee</p>
            </div>

            <div className="info-box">
              <p className="box-title">PERSONALIZATION</p>
              <h2>4 macro archetypes</h2>
              <p className="small">Keto, low FODMAP & more</p>
            </div>
          </div>
        </div>

        <div className="right-image">
          <img src={abouts} alt="vegetable-circle" />
          <p className="kitchen-hubs">KITCHEN HUBS</p>
          <p className="cities">6 cities</p>
        </div>
      </section>

      {/* MENU SECTION */}
      <section className="menu-section">
        <p className="top-tag">SEASONAL CATEGORIES</p>
        <h1 className="main-title">Our curated menu</h1>
        <p className="sub-title">
          Every category is rotated quarterly so you always get peak flavor.
        </p>

        <div className="menu-grid">
          {[ 
            { img: summer, title: "Summer", desc: "Citrus, stone fruit, mint" },
            { img: fruit, title: "Fruit bowls", desc: "Tropical energy boosts" },
            { img: mexican, title: "Mexican", desc: "Charred corn & smoky" },
            { img: asian, title: "Asian pantry", desc: "Sesame, miso, umami" },
            { img: spring, title: "Spring greens", desc: "Peas, radish, herb oil" },
            { img: winter, title: "Winter harvest", desc: "Roots, grains, warmth" },
          ].map((item, i) => (
            <div className="menu-card" key={i}>
              <div className="icon-circle">
                <img src={item.img} alt={item.title} />
              </div>
              <h3>{item.title}</h3>
              <p className="desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NATURAL SECTION */}
      <section className="natural-section">
        <div className="content-box left top">
          <h2>Natural</h2>
          <p>Embrace the essence of nature.</p>
          <img src={veg11} className="veg-icon" alt="Veg Icon" />
        </div>

        <div className="content-box right top">
          <h2>Natural</h2>
          <p>Pure and wholesome.</p>
          <img src={veg6} className="veg-icon" alt="Veg Icon" />
        </div>

        <div className="center-image">
          <img src={foodDisk2} alt="Salad Bowl" />
        </div>

        <div className="content-box left bottom">
          <h2>Natural</h2>
          <p>Fresh ingredients.</p>
          <img src={veg10} className="veg-icon" alt="Veg Icon" />
        </div>

        <div className="content-box right bottom">
          <h2>Natural</h2>
          <p>Simply delicious.</p>
          <img src={veg7} className="veg-icon" alt="Veg Icon" />
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services-section">
        <h1>
          Our <span>Services <img src={titleLeaf} alt="icon" /></span>
        </h1>

        <div className="services-container">
          <div className="service-card">
            <img src={nutrition} alt="icon" />
            <h2>Fresh from <span>Nutrition</span></h2>
            <p>Indulge in vitality.</p>
          </div>

          <div className="service-card">
            <img src={organic} alt="icon" />
            <h2>100% <span>Organic</span></h2>
            <p>Pure & wholesome.</p>
          </div>

          <div className="service-card">
            <img src={premiumQuality} alt="icon" />
            <h2>Premium <span>Quality</span></h2>
            <p>Experience excellence.</p>
          </div>

          <div className="service-card">
            <img src={naturalProduct} alt="icon" />
            <h2>Natural <span>Product</span></h2>
            <p>Authenticity & freshness.</p>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="products-section">
        <h1>Our <span>Products 🥬</span></h1>

        <div className="products-wrapper">
          <div className="product-slider">
            <div className="product-card">
              <img className="product-img" src={product6} alt="product6" />
              <div className="rating"><i>★</i> 4.5</div>
              <h2>Greek Salad with Lettuce</h2>
              <p>The Mediterranean charm...</p>
              <div className="bottom-row">
                <span className="price">$4.00</span>
                <button className="add-btn">+</button>
              </div>
            </div>

            <div className="product-card">
              <img className="product-img" src={product5} alt="product5" />
              <div className="rating"><i>★</i> 4.0</div>
              <h2>Italian Pasta Salad</h2>
              <p>Italian vibes...</p>
              <div className="bottom-row">
                <span className="price">$8.00</span>
                <button className="add-btn">+</button>
              </div>
            </div>

            <div className="product-card">
              <img className="product-img" src={product3} alt="product3" />
              <div className="rating"><i>★</i> 4.0</div>
              <h2>Caesar Salad</h2>
              <p>A symphony of freshness...</p>
              <div className="bottom-row">
                <span className="price">$3.00</span>
                <button className="add-btn">+</button>
              </div>
            </div>
          </div>
        </div>

        <a href="/product">
          <button className="view-more">View More</button>
        </a>
      </section>

      {/* OFFER SECTION */}
      <section>
        <div className="hero">
          <div className="hero-left">
            <h4>New Product</h4>
            <h1>Fresh, Healthy, Organic,<br />Delicious Salad</h1>
            <p>
              A celebration of well-being.
            </p>

            <a href="/product">
              <button className="btn">Learn More</button>
            </a>
          </div>

          <div className="hero-right">
            <img src={offer} className="bg-shape" alt="offer" />
            <img src={offer} className="salad-img" alt="offer" />

            <div className="badge">50%<br />off</div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL SECTION */}
      <section>
        <div className="section">
          <h1>What Our <span>Customers Say</span></h1>

          <div className="container">
            <div className="card">
              <div className="arrow left-arrow">‹</div>

              <div className="user-block">
                <div className="circles">
                  <div className="c1"></div>
                  <div className="c2"></div>
                  <div className="avatar">
                    <img src={profile} alt="user" />
                  </div>
                </div>
              </div>

              <div className="name">Amelia Kimani</div>

              <div className="text">
                TerraEats has completely transformed my perspective on healthy eating.
              </div>

              <div className="stars">⭐⭐⭐⭐⭐</div>
            </div>

            {/* Card 2 */}
            <div className="card">
              <div className="arrow right-arrow">›</div>

              <div className="user-block">
                <div className="circles">
                  <div className="c1"></div>
                  <div className="c2"></div>
                  <div className="avatar">
                    <img src={profile} alt="user" />
                  </div>
                </div>
              </div>

              <div className="name">Amelia Kimani</div>

              <div className="text">
                A delightful dance of sweet and savory.
              </div>

              <div className="stars">⭐⭐⭐⭐⭐</div>

              <img src={tomato} className="tomato" alt="tomato" />
            </div>
          </div>
        </div>
      </section>

      {/* RESERVATION SECTION */}
      <section className="reservation">
        <div className="left-box">
          <h1>
            Do You Have Any Dinner <br />
            Plan Today? <span>Reserve Your <br /> Table</span>
          </h1>

          <form>
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
            <a href="/405">
            <button type="button">Make Reservation</button>
            </a>
          </form>
        </div>

        <div className="right-box">
          <img src={reserveTable} alt="Dinner" />
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter-box">
        <div className="newsletter-content">
          <h2>Sign Up To Get Updates & News<br /> About Us.</h2>

          <div className="newsletter-form">
            <input type="text" placeholder="Placeholder" />
            <button>Subscribe</button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
