import React from "react";
import { useNavigate } from "react-router-dom";

import weddingNormal from "./images/wedding-normal.jpg";
import weddingPremium from "./images/wedding-premium.jpg";
import weddingModern from "./images/wedding-modern.jpg";
import birthdayNormal from "./images/birthday-normal.jpg";
import birthdayPremium from "./images/birthday-premium.jpg";
import birthdayModern from "./images/birthday-modern.jpg";
import festivalNormal from "./images/festival-normal.jpg";
import festivalPremium from "./images/festival-premium.jpg";
import festivalModern from "./images/festival-modern.jpg";

const DATA = {
  Wedding: [
    { type: "Basic", desc: "Simple floral wedding decoration with soft pastel ribbons and basic floral touches.", price: 1000, img: weddingNormal, seller: "Selva Rani", badge: "Popular" },
    { type: "Premium", desc: "Premium wedding decor with roses, drapes, and premium light arrangements.", price: 2000, img: weddingPremium, seller: "Anu & Pushpa", badge: "Best Seller" },
    { type: "Standard", desc: "Modern wedding decor with white & gold theme, LED lighting and sleek styling.", price: 3000, img: weddingModern, seller: "Keerthi", badge: "New" },
  ],
  Birthday: [
    { type: "Basic", desc: "Basic balloon and ribbon birthday decoration for kids or adults.", price: 600, img: birthdayNormal, seller: "Selva Rani" },
    { type: "Premium", desc: "Premium setup with lights, balloons, and themed decor.", price: 1200, img: birthdayPremium, seller: "Anu & Pushpa", badge: "Popular" },
    { type: "Standard", desc: "Trendy birthday decoration with custom LED lights and themed setups.", price: 1800, img: birthdayModern, seller: "Keerthi" },
  ],
  Festival: [
    { type: "Basic", desc: "Simple festival decoration with flowers and diyas for a festive vibe.", price: 800, img: festivalNormal, seller: "Selva Rani" },
    { type: "Premium", desc: "Premium decoration with lights, flowers, and festive arrangements.", price: 1500, img: festivalPremium, seller: "Anu & Pushpa", badge: "Best Seller" },
    { type: "Standard", desc: "Modern festival decor with LED lights, ribbons, and stylish setups.", price: 2200, img: festivalModern, seller: "Keerthi" },
  ],
};

function HomePage() {
  const navigate = useNavigate();

  const handleClick = (category, type) => {
    navigate(`/detail/${category}/${type}`);
  };

  const headingColor = "#6a0dad"; 
  const buttonColor = "#7b1fa2";  

  return (
    <div className="container py-5">
      <h1
        className="text-center mb-5 fw-bold"
        style={{ color: headingColor }}
      >
        Car Decoration Services
      </h1>

      {Object.entries(DATA).map(([category, items], index) => (
        <div key={index} className="mb-5">
          <h2 className="mb-4 fw-bold" style={{ color: headingColor }}>
            {category} Decoration
          </h2>

          <div className="row g-4">
            {items.map((item, idx) => (
              <div className="col-12 col-md-4" key={idx}>
                <div
                  className="card shadow-sm h-100 hover-scale animate__animated animate__fadeInUp"
                  style={{ cursor: "pointer", transition: "transform 0.3s" }}
                  onClick={() => handleClick(category, item.type)}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  <div className="position-relative">
                    <img
                      src={item.img}
                      className="card-img-top"
                      alt={item.type}
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                    {item.badge && (
                      <span className="position-absolute top-0 start-0 badge bg-warning text-dark m-2">{item.badge}</span>
                    )}
                  </div>

                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{item.type} Decoration</h5>
                    <p className="card-text">{item.desc}</p>
                    <p className="fw-bold text-danger">₹{item.price}</p>
                    <p className="text-secondary fw-bold">Seller: {item.seller}</p>
                    <button
                      className="btn mt-auto animate__animated animate__pulse animate__infinite"
                      style={{ backgroundColor: buttonColor, borderColor: buttonColor, color: "white" }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default HomePage;
export { DATA };
