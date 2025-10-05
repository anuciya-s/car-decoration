import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { DATA } from "./HomePage";

function DetailPage() {
  const { category, type } = useParams();
  const navigate = useNavigate();

  const item = DATA[category].find(i => i.type === type);


  const headingColor = "#6a0dad"; 
  const buttonColor = "#7b1fa2";  
  return (
    <div className="container py-5">
      {/* Back Button */}
      <button className="btn btn-secondary mb-4" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="row g-4 align-items-center">
        {/* Image */}
        <div className="col-md-6 animate__animated animate__fadeInLeft">
          <div
            style={{
              border: `3px solid ${headingColor}`,
              borderRadius: "10px",
              overflow: "hidden",
              maxHeight: "400px"
            }}
          >
            <img
              src={item.img}
              className="img-fluid"
              alt={item.type}
              style={{ objectFit: "cover", width: "100%", height: "100%" }}
            />
          </div>
        </div>
        {/* Details */}
        <div className="col-md-6 animate__animated animate__fadeInRight">
          <h2 style={{ color: headingColor }} className="fw-bold">
            {category} - {type} Decoration
          </h2>
          <p className="mt-3">{item.desc}</p>
          <ul>
            <li>High quality materials</li>
            <li>Easy installation</li>
            <li>Customizable color & theme</li>
          </ul>
          <h4 className="text-danger fw-bold">Price: ₹{item.price}</h4>
          <button
            className="btn mt-3 animate__animated animate__pulse animate__infinite"
            style={{ backgroundColor: buttonColor, borderColor: buttonColor, color: "white" }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default DetailPage;
