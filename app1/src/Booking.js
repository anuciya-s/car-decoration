import React, { useState } from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaFacebook, FaInstagram } from "react-icons/fa";
import "./Booking.css";
import PageNavigation from "./components/PageNavigation";
export default function ContactBooking() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    alert("Booking Confirmed!");
  };

  return (
    <div className="contact-container">
      
      {/* Header */}
      <header className="contact-header">
        <h1>Contact Us</h1>
        <p>Book your car decoration service easily below</p>
      </header>

      {/* Booking Card */}
      <div className="booking-card">
        <h2>Car Decoration Booking</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Your Name" required />
          <input type="date" required />
          <input type="text" placeholder="Customization Details" required />
          <select required>
            <option value="">Select Car Type</option>
            <option>Wedding Car</option>
            <option>Birthday Car</option>
            <option>Corporate Event</option>
            <option>Other</option>
          </select>
          <button type="submit">Confirm Booking</button>
        </form>
        {submitted && <p className="success-msg">Booking Confirmed!</p>}
      </div>

      {/* Map Section */}
      <div className="section">
        <h3>Find Us</h3>
        <iframe
          className="map-frame"
          title="map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.503125570349!2d78.1214!3d8.7139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b04efb26e0e5a5f%3A0x123456789!2sYour%20Location!5e0!3m2!1sen!2sin!4v1630000000000"
        ></iframe>
      </div>

      {/* Contact Info */}
      <div className="section contact-info">
        <h3>Contact Info</h3>
        <p><FaPhone /> 7010529833</p>
        <p><FaEnvelope /> pushpapush466@gmail.com</p>
        <p><FaMapMarkerAlt /> Tirunelveli, Tamil Nadu</p>
        <div className="social-icons">
          <a href="https://wa.me/917010529833" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
          <a href="https://facebook.com/pushpapush" target="_blank" rel="noreferrer"><FaFacebook /></a>
          <a href="https://instagram.com/pushpapush" target="_blank" rel="noreferrer"><FaInstagram /></a>
        </div>
      </div>
<PageNavigation />
    </div>
  );
}