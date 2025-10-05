import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./About.css";
import PageNavigation from "./components/PageNavigation";
// ✅ Import video and gallery images
import carVideo from "./assets/car-deco.mp4";
import gallery1 from "./images/birthday-premium.jpg";
import gallery2 from "./images/festival-modern.jpg";
import gallery3 from "./images/thar1.jpg";
import gallery4 from "./images/purple.jpg";


const AboutUs = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true }); // 1 sec animations, only once
  }, []);

  return (
    <div className="about-us">

      {/* Header */}
      <section className="about-header" data-aos="fade-down">
        <h1>About Car Decoration</h1>
        <p>We Make Your Journeys More Beautiful</p>
      </section>

      {/* Intro */}
      <section className="about-intro" data-aos="fade-up">
        <p>
          At <strong>Car Decoration</strong>, we believe your car is more than just a vehicle — it’s a reflection of your personality.
        </p>
      </section>

      {/* Services */}
      <section className="about-services">
        <h2 data-aos="fade-right">Our Services</h2>
        <div className="services-list">
          <div className="service-card" data-aos="zoom-in">
            <h3>🎀 Car Decoration</h3>
            <p>Wedding, Parties, Festivals – we decorate for every occasion.</p>
          </div>
          <div className="service-card" data-aos="zoom-in" data-aos-delay="100">
            <h3>🚗 Car Rental</h3>
            <p>Premium & Affordable cars for every journey.</p>
          </div>
          <div className="service-card" data-aos="zoom-in" data-aos-delay="200">
            <h3>✨ Customized Decoration</h3>
            <p>Theme-based designs made just for you.</p>
          </div>
        </div>
      </section>

      {/* Video */}
      <section className="about-video" data-aos="fade-up">
        <h2>See Us in Action</h2>
        <video
          width="80%"
          height="400"
          controls
          autoPlay
          muted
          loop
          playsInline
          style={{ borderRadius: "10px", border: "2px solid #6a0dad" }}
        >
          <source src={carVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </section>

      {/* Why Choose Us */}
      <section className="about-why" data-aos="fade-left">
        <h2>Why Choose Us?</h2>
        <ul>
          <li>🌟 5+ Years of Experience</li>
          <li>😊 500+ Happy Customers</li>
          <li>💰 Affordable Packages</li>
          <li>💎 Premium & Creative Designs</li>
        </ul>
      </section>

      {/* Gallery */}
      <section className="about-gallery" data-aos="fade-up">
        <h2>Our Work Showcase</h2>
        <div className="gallery-grid">
          <img src={gallery1} alt="Gallery 1" />
          <img src={gallery2} alt="Gallery 2" />
          <img src={gallery3} alt="Gallery 3" />
          <img src={gallery4} alt="Gallery 4" />
        </div>
      </section>

      {/* Testimonials */}
      <section className="about-testimonials" data-aos="fade-up">
        <h2>What Our Customers Say</h2>
        <div className="testimonial-list">
          <blockquote>“Car Decoration made my wedding unforgettable!” – Priya</blockquote>
          <blockquote>“Affordable and stylish decorations. Loved the experience!” – Rahul</blockquote>
          <blockquote>“Best team for customized car themes!” – Kavitha</blockquote>
        </div>
      </section>
<PageNavigation />
    </div>
  );
};

export default AboutUs;
