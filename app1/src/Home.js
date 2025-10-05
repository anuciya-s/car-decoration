import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import PageNavigation from "./components/PageNavigation";
import carImage from "./images/car.jpg";
import tharImage from "./images/thar.jpg";
import thar1Image from "./images/thar1.jpg";
import purpleImage from "./images/purple.jpg";
import car1Image from "./images/car1.jpg";

function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const images = [carImage, tharImage, thar1Image, purpleImage, car1Image];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  const goPrev = () =>
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
  const goNext = () =>
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (feedback.trim() && rating > 0) {
      setSubmitted(true);
      setFeedback("");
      setRating(0);
    }
  };

  return (
    <div className="home-container">

      {/* Top Menu */}
      <div className="top-menu-container">
        <div
          className="menu-icon"
          onClick={toggleMenu}
          role="button"
          aria-label="Toggle menu"
        >
          ☰
        </div>
        <ul className="top-menu">
          <li><Link to="/home">Home</Link></li>
          <li><Link to="/aboutus">Ventors</Link></li>
          <li><Link to="/gallery">Gallery</Link></li>
          <li><Link to="/about">About Us</Link></li> {/* Updated */}
          <li><Link to="/contact">Contact Us</Link></li>
          
        </ul>
      </div>

      {/* Mobile Nav */}
      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/aboutus">Ventors</Link></li>
        <li><Link to="/gallery">Gallery</Link></li>
        <li><Link to="/about">About Us</Link></li> {/* Updated */}
        <li><Link to="/contact">Contact Us</Link></li>
      </ul>

      <h1 className="design">✨ Your Wedding, Our Royal Touch on Wheels ✨</h1>

      {/* Slideshow */}
      <div className="slideshow-container">
        <button className="prev" onClick={goPrev}>&#10094;</button>
        <img src={images[currentIndex]} alt="Wedding Car" className="img-thumbnail" />
        <div className="slideshow-overlay">
          <h1>Welcome to Our Website</h1>
          <p>Explore our services, check out our gallery, and contact us for more information.</p>
         <Link to="/gallery" className="cta-button">Explore Gallery</Link>

        </div>
        <button className="next" onClick={goNext}>&#10095;</button>
      </div>

      {/* Feedback Section */}
      <section className="feedback-section">
        <h2>💬 Share Your Feedback</h2>
        {submitted ? (
          <p className="thank-you">Thank you for your valuable feedback! 💖</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <textarea
              placeholder="Write your feedback here..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              required
            />
            <div className="rating">
              <span>Rate Us: </span>
              {[1,2,3,4,5].map(num => (
                <span
                  key={num}
                  className={rating >= num ? "star selected" : "star"}
                  onClick={() => setRating(num)}
                >★</span>
              ))}
            </div>
            <button type="submit" className="cta-button">Submit</button>
          </form>
        )}
      </section>
 <PageNavigation />
    </div>
  );
}

export default Home;
