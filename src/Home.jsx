import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const popularItems = [
    { name: "Dosa", image: "/Images/veg_items/Dosa.jpg", category: "veg", desc: "Crispy, golden & served with chutney and sambar.", rating: "4.7", icon: "fas fa-utensils" },
    { name: "Pasta", image: "/Images/veg_items/Pasta.jpg", category: "veg", desc: "Italian goodness with rich sauce and veggies.", rating: "4.6", icon: "fas fa-pizza-slice" },
    { name: "GreenAppleMojito", image: "/Images/cooldrinks/Green Apple Mojito.jpg", category: "cooldrinks", desc: "Refreshing blend of green apple & mint.", rating: "4.8", icon: "fas fa-glass-martini-alt" },
    { name: "Burger", image: "/Images/veg_items/Burger.jpg", category: "veg", desc: "Juicy, flavorful & made just the way you love.", rating: "4.5", icon: "fas fa-hamburger" },
    { name: "OrangeJuice", image: "/Images/cooldrinks/Orange Juice.jpg", category: "cooldrinks", desc: "Freshly squeezed for a burst of energy.", rating: "4.6", icon: "fas fa-cocktail" },
    { name: "Chicken", image: "/Images/Nonveg_items/ChickenBiryani.jpg", category: "nonveg", desc: "Spiced to perfection & full of irresistible flavor.", rating: "4.7", icon: "fas fa-drumstick-bite" },
    { name: "MintMojito", image: "/Images/cooldrinks/Mint Mojito.jpg", category: "cooldrinks", desc: "Cool, minty and perfectly refreshing.", rating: "4.9", icon: "fas fa-glass-whiskey" },
    { name: "Biryani", image: "/Images/veg_items/Biryani.jpg", category: "veg", desc: "Aromatic basmati rice cooked with exotic spices.", rating: "4.8", icon: "fas fa-seedling" },
    { name: "Fishfry", image: "/Images/Nonveg_items/FishFry.jpg", category: "nonveg", desc: "Crispy and spicy fried fish delight.", rating: "4.5", icon: "fas fa-fish" },
    { name: "Kova", image: "/Images/Milk_items/Kova.jpg", category: "milk", desc: "Rich and creamy traditional sweet.", rating: "4.9", icon: "fas fa-ice-cream" }
  ];

  return (
    <div className="home-wrapper">
      {/* ===== HERO SECTION ===== */}
      <div className="home-container">
        {/* ===== TOP BAR ===== */}
        <div className="top-bar">
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input type="text" placeholder="Search for delicious food..." />
          </div>
          <div className="top-right">
            <div className="notification-bell">
              <i className="fas fa-bell"></i>
              <span className="badge">3</span>
            </div>
            <div className="user-profile">
              <i className="fas fa-user-circle"></i>
              <span>Guest</span>
              <i className="fas fa-chevron-down" style={{fontSize: '12px', marginLeft: '6px'}}></i>
            </div>
          </div>
        </div>

        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="bg-video"
          src="/Images/videos/food3.mp4"
        />

        <div className="overlay">
          <div className="hero-content">
            <div className="hot-fresh-badge">
              🔥 Hot & Fresh
            </div>
            
            <h1 className="hero-title">
              Welcome to <br />
              <span className="text-gradient">DishDelight</span>
            </h1>
            
            <p className="hero-subtitle">
              🤤 Food that gives happiness and enjoyment 🤤
            </p>

            <div className="feature-pills">
              <div className="pill"><i className="fas fa-truck"></i> Fast Delivery</div>
              <div className="pill"><i className="fas fa-medal"></i> Best Quality</div>
              <div className="pill"><i className="fas fa-lock"></i> Secure Payment</div>
            </div>

            <button
              type="button"
              className="order-btn"
              onClick={() => navigate("/veg")}
            >
              🍔 Order Now <i className="fas fa-arrow-right" style={{marginLeft: '8px'}}></i>
            </button>
          </div>
        </div>

        {/* ===== FEATURE CARDS ROW ===== */}
        <div className="feature-cards-row">
          <div className="feature-card">
            <div className="icon-wrapper icon-orange"><i className="fas fa-leaf"></i></div>
            <div className="feature-text">
              <h4>Fresh Ingredients</h4>
              <p>We use only the freshest and highest quality ingredients.</p>
            </div>
          </div>
          <div className="feature-card">
            <div className="icon-wrapper icon-red"><i className="fas fa-utensils"></i></div>
            <div className="feature-text">
              <h4>Hygienic Cooking</h4>
              <p>Prepared in a clean and safe environment.</p>
            </div>
          </div>
          <div className="feature-card">
            <div className="icon-wrapper icon-yellow"><i className="fas fa-shipping-fast"></i></div>
            <div className="feature-text">
              <h4>On Time Delivery</h4>
              <p>Your food delivered hot and on time.</p>
            </div>
          </div>
          <div className="feature-card">
            <div className="icon-wrapper icon-green"><i className="fas fa-headset"></i></div>
            <div className="feature-text">
              <h4>24/7 Support</h4>
              <p>We're here to help you anytime, anywhere.</p>
            </div>
          </div>
        </div>
      </div>

      {/* ===== POPULAR ITEMS SCROLL ===== */}
      <div className="popular-section">
        {/* Background Decorations */}
        <svg className="bg-leaf" width="160" height="160" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 22l8.5-8.5"/>
        </svg>
        <svg className="bg-chili" width="140" height="140" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10.5 4.5c.3-1 .8-2 1.5-2.5 1-.7 2.2-.4 3 .4 1 1.2 1.3 3.6-1.5 6-.5.4-1.2 1-1.5 1.5-.5.7-1 1.7-.5 2.5s1.8 1.5 2.5.5c.3-.5.5-1.5 1-2.5.3-.5 1-1.5 1.5-1.5 1.4.1 2.3.8 2.5 2 .2 1.3-1.6 3-3.5 5.5-2.8 3.5-7.5 7-10.5 7s-4.5-2-4.5-4.5 1.5-6.5 4.5-9.5c2-2 4-3 5.5-4.5z"/>
        </svg>
        <div className="bg-dots dot-left"></div>
        <div className="bg-dots dot-right"></div>

        <h3 className="popular-subtitle"><i className="fas fa-arrow-right" style={{marginRight: '8px', fontSize: '12px'}}></i> OUR SIGNATURE DISHES <i className="fas fa-arrow-left" style={{marginLeft: '8px', fontSize: '12px'}}></i></h3>
        <h2 className="popular-title">
          Popular <span className="highlight">Choices</span>
        </h2>
        <p className="popular-desc">
          Explore our most loved dishes, made with the finest ingredients<br/>and served with passion. ❤️
        </p>

        <div className="popular-carousel-wrapper">
          <button className="carousel-btn prev-btn" onClick={() => {
            if (document.querySelector('.scroll-container')) {
              document.querySelector('.scroll-container').scrollBy({ left: -300, behavior: 'smooth' });
            }
          }}><i className="fas fa-arrow-left"></i></button>
          <div className="scroll-container">
            <div className="scroll-content">
              {popularItems.map((item, index) => (
                <div
                  key={index}
                  className="scroll-card"
                  onClick={() => navigate(`/${item.category}`)}
                >
                  <img src={item.image} alt={item.name} className="scroll-img" />
                  <div className="scroll-card-body">
                    <div className="scroll-card-header">
                      <div className="scroll-card-icon"><i className={item.icon}></i></div>
                      <span className="scroll-name">{item.name}</span>
                    </div>
                    <p className="scroll-card-desc">{item.desc}</p>
                    <div className="scroll-card-footer">
                      <span className="scroll-rating"><i className="fas fa-star"></i> {item.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button className="carousel-btn next-btn" onClick={() => {
            if (document.querySelector('.scroll-container')) {
              document.querySelector('.scroll-container').scrollBy({ left: 300, behavior: 'smooth' });
            }
          }}><i className="fas fa-arrow-right"></i></button>
        </div>
      </div>

      {/* ===== COUPON BANNER ===== */}
      <div className="coupon-banner">
        <div className="coupon-content">
          <i className="fas fa-gift gift-icon"></i>
          <h2 className="coupon-title">🎁 Flat Discounts on Your Orders!</h2>
          <p className="coupon-subtitle">Use these codes to save instantly:</p>

          <div className="coupon-row">
            <div className="coupon-card orange">PRUDHVI2002 — 10%</div>
            <div className="coupon-card green">SANKAR13 — 20%</div>
            <div className="coupon-card pink">WELCOME5 — 5%</div>
            <div className="coupon-card blue">FESTIVE25 — 25%</div>
            <div className="coupon-card purple">SAVE10 — 5%</div>
            <div className="coupon-card gold">POOJI11 — 24%</div>
            <div className="coupon-card teal">MKRAO — 13%</div>
          </div>
        </div>
      </div>

      
      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-col brand-col">
            <h2 className="footer-title">DishDelight</h2>
            <p className="footer-text">
              Serving fresh, delicious meals with love and speed right to your doorstep.
              Follow us and stay connected!
            </p>
            <div className="social-icons">
              <a href="https://www.instagram.com/sankar_gowd/" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
              <a href="https://github.com/Prudhvisankar2002" target="_blank" rel="noopener noreferrer"><i className="fab fa-github"></i></a>
              <a href="https://www.linkedin.com/in/prudhvi-sankar-m-4357b0267/" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin-in"></i></a>
              <a href="https://www.youtube.com/@91.cse-bmathinaprudhvisank32" target="_blank" rel="noopener noreferrer"><i className="fab fa-youtube"></i></a>
            </div>
          </div>

          <div className="footer-col links-col">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/veg">Veg Menu</a></li>
              <li><a href="/nonveg">Non-Veg Menu</a></li>
              <li><a href="/contact">Contact Support</a></li>
            </ul>
          </div>

          <div className="footer-col contact-col">
            <h3>Contact Us</h3>
            <p><i className="fas fa-map-marker-alt"></i> 123 Foodie Lane, Culinary City, Foodland 560001</p>
            <p><i className="fas fa-phone-alt"></i> +91 98765 43210</p>
            <p><i className="fas fa-phone-alt"></i> +91 91234 56789</p>
            <p><i className="fas fa-envelope"></i> support@dishdelight.com</p>
          </div>
        </div>

        <hr className="footer-line" />

        <div className="footer-bottom">
          <p className="footer-copy">© 2026 DishDelight. All rights reserved.</p>
          <div className="footer-legal">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
