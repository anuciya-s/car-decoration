import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import "./OwnerForm.css";


const OwnerForm = ({ owners, setOwners }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    img: "/assets/default.jpg",
    name: "",
    experience: "",
    package: "",
    workDescription: "",
    city: "",
    gender: "",
    phone: "",
    email: ""
  });

  useEffect(() => {
    if (id !== undefined && owners[id]) {
      setFormData(owners[id]);
    }
  }, [id, owners]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (id !== undefined) {
      const updated = [...owners];
      updated[id] = formData;
      setOwners(updated);
    } else {
      setOwners([...owners, formData]);
    }
    navigate("/aboutus");
  };

  return (
    <div className="form-page">
      <form className="form-card google-form-style" onSubmit={handleSubmit}>
        <h2>{id !== undefined ? "Edit Owner" : "Add New Owner"}</h2>

        <label>Name</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />

        <label>Experience</label>
        <input
          type="text"
          value={formData.experience}
          onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
          required
        />

        <label>Package</label>
        <input
          type="text"
          value={formData.package}
          onChange={(e) => setFormData({ ...formData, package: e.target.value })}
          required
        />

        <label>Work Description</label>
        <textarea
          value={formData.workDescription}
          onChange={(e) =>
            setFormData({ ...formData, workDescription: e.target.value })
          }
          required
        ></textarea>

        <label>City</label>
        <input
          type="text"
          value={formData.city}
          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
          required
        />

        <label>Gender</label>
        <input
          type="text"
          value={formData.gender}
          onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
        />

        <label>Phone</label>
        <input
          type="text"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        />

        <label>Email</label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />

        <div className="form-actions">
          <button type="submit">Save</button>
          <button type="button" onClick={() => navigate("/aboutus")}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default OwnerForm;
