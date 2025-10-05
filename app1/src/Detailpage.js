import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { DATA } from "./HomePage";

function DetailPage() {
  const { category, type } = useParams();
  const navigate = useNavigate();

  const item = DATA[category].find((i) => i.type === type);

  const headingColor = "#6a0dad";
  const buttonColor = "#7b1fa2";

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    customization: "",
    carType: item.type,
    price: item.price,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updatedPrice = formData.price;

    if (name === "carType") {
      const selected = DATA[category].find((i) => i.type === value);
      if (selected) updatedPrice = selected.price;
    }

    setFormData({ ...formData, [name]: value, price: updatedPrice });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Booking Successful!\nName: ${formData.name}\nDate: ${formData.date}\nCar Type: ${formData.carType}\nPrice: ₹${formData.price}\nCustomization: ${formData.customization}`);
    setShowForm(false);
  };

  return (
    <div className="container py-5">
      <button className="btn btn-secondary mb-4" onClick={() => navigate(-1)}>← Back</button>
      <div className="row g-4 align-items-center">
        <div className="col-md-6 animate__animated animate__fadeInLeft">
          <div style={{ border: `3px solid ${headingColor}`, borderRadius: "10px", overflow: "hidden", maxHeight: "400px" }}>
            <img src={item.img} className="img-fluid" alt={item.type} style={{ objectFit: "cover", width: "100%", height: "100%" }} />
          </div>
        </div>

        <div className="col-md-6 animate__animated animate__fadeInRight">
          <h2 style={{ color: headingColor }} className="fw-bold">{category} - {type} Decoration</h2>
          <p className="mt-3">{item.desc}</p>
          <ul>
            <li>High quality materials</li>
            <li>Easy installation</li>
            <li>Customizable color & theme</li>
          </ul>
          <h4 className="text-danger fw-bold">Price: ₹{formData.price}</h4>

          {!showForm ? (
            <button className="btn mt-3 animate__animated animate__pulse animate__infinite" style={{ backgroundColor: buttonColor, borderColor: buttonColor, color: "white" }} onClick={() => setShowForm(true)}>Book Now</button>
          ) : (
            <form className="mt-4" onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-bold">Your Name</label>
                <input type="text" className="form-control" name="name" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label fw-bold">Date</label>
                <input type="date" className="form-control" name="date" value={formData.date} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label fw-bold">Customization</label>
                <textarea className="form-control" name="customization" rows="3" placeholder="Tell us your decoration ideas..." value={formData.customization} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label fw-bold">Car Type</label>
                <select className="form-select" name="carType" value={formData.carType} onChange={handleChange}>
                  {DATA[category].map((option, idx) => (
                    <option key={idx} value={option.type}>{option.type} - ₹{option.price}</option>
                  ))}
                </select>
              </div>
              <h5 className="fw-bold text-danger">Final Price: ₹{formData.price}</h5>
              <button type="submit" className="btn mt-3" style={{ backgroundColor: buttonColor, borderColor: buttonColor, color: "white" }}>Confirm Booking</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default DetailPage;
