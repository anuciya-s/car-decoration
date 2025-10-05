import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AboutUs.css";
import PageNavigation from "./components/PageNavigation";
// Import images from src/assets
import anuciyaImg from "./assets/anuciya.jpg";
import keerthiImg from "./assets/keerthi.jpg";
import pushpaImg from "./assets/pushpa.jpg";
import rajImg from "./assets/raj.jpg";

// Default 4 owners
const defaultOwners = [
  {
    img: anuciyaImg,
    name: "Anuciya",
    experience: "5 years",
    package: "Premium",
    workDescription: "Specializes in wedding car decorations only.",
    city: "Chennai",
    gender: "Female",
    phone: "+91 9876543210",
    email: "anuciya@example.com",
  },
  {
    img: keerthiImg,
    name: "Keerthi",
    experience: "3 years",
    package: "Standard",
    workDescription: "Offers car rental services along with decoration.",
    city: "Bangalore",
    gender: "Male",
    phone: "+91 9123456780",
    email: "keerthi@example.com",
  },
  {
    img: pushpaImg,
    name: "Pushpa",
    experience: "7 years",
    package: "Premium",
    workDescription: "Handles corporate and minimalistic car decoration designs.",
    city: "Coimbatore",
    gender: "Male",
    phone: "+91 9988776655",
    email: "pushpa@example.com",
  },
  {
    img: rajImg,
    name: "Selva Rani",
    experience: "4 years",
    package: "Basic",
    workDescription: "Specializes in budget-friendly car decoration packages.",
    city: "Hyderabad",
    gender: "Female",
    phone: "+91 6369680930",
    email: "selva@example.com",
  },
];


const AboutUs = ({ owners, setOwners }) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("city");

  const data = owners.length > 0 ? owners : defaultOwners;

  // Filter owners based on search
  const filteredOwners = data.filter((owner) => {
    const term = search.toLowerCase();
    if (filterType === "city") return owner.city.toLowerCase().includes(term);
    if (filterType === "package") return owner.package.toLowerCase().includes(term);
    if (filterType === "work") return owner.workDescription.toLowerCase().includes(term);
    return true;
  });

  // Navigate to HomePage and pass owner info
  const handleOwnerClick = (owner) => {
    navigate("/homepage", { state: { ownerCity: owner.city, ownerPackage: owner.package } });
  };

  const handleAddNewOwner = () => navigate("/owner/new");
  const handleEditOwner = (index) => navigate(`/owner/${index}`);
  const handleDeleteOwner = (index) => {
    if (window.confirm("Are you sure you want to delete this owner?")) {
      const updated = [...data];
      updated.splice(index, 1);
      setOwners(updated);
    }
  };

  return (
    <div className="aboutus-container">
      <h1 className="title">Ventors</h1>
      <p className="page-description">
        Welcome to Ventors! We are a curated network of professional car decorators 
        and rental experts who bring elegance, style, and personality to every vehicle. 
        Browse our talented owners, explore their packages, and discover the perfect fit 
        for your special occasion.
      </p>

      {/* Search / Filter */}
      <div className="search-filter">
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="filter-select"
        >
          <option value="city">City</option>
          <option value="package">Package</option>
          <option value="work">Work Type</option>
        </select>
        <input
          type="text"
          placeholder={`Search by ${filterType}`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="owner-search"
        />
      </div>

      {/* Owners horizontal scroll */}
      <div className="owner-container-horizontal">
        {filteredOwners.map((owner, i) => (
          <div
            className="owner-card pastel-violet-card"
            key={i}
            onClick={() => handleOwnerClick(owner)}
          >
            <img src={owner.img} alt={owner.name} className="owner-img" />
            <h4>{owner.name}</h4>
            <p><b>Experience:</b> {owner.experience}</p>
            <p><b>Package:</b> {owner.package}</p>
            <p><b>Work:</b> {owner.workDescription}</p>
            <p><b>City:</b> {owner.city}</p>
            <p><b>Gender:</b> {owner.gender}</p>
            <p><b>Phone:</b> {owner.phone}</p>
            <p><b>Email:</b> {owner.email}</p>

            <div className="owner-actions">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleEditOwner(i);
                }}
              >
                Edit
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteOwner(i);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {/* Add New Profile Card */}
        <div className="owner-card add-owner-card" onClick={handleAddNewOwner}>
          <h3>+ New Profile</h3>
        </div>
      </div>

      <footer className="footer pastel-violet-card">
        &copy; 2025 Car Decoration Project. All Rights Reserved.
      </footer>
      <PageNavigation />
    </div>
  );
};

export default AboutUs;
