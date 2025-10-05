import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import Login from "./Login";
import HomePage from "./HomePage";
import DetailPage from "./Detailpage";  
import About from "./About";
import "bootstrap/dist/css/bootstrap.min.css";
import "animate.css/animate.min.css";
import "animate.css";
import AboutUs from "./AboutUs";
import OwnerForm from "./OwnerForm";
import Gallery from "./Gallery";
import ContactBooking from "./Booking";


function App() {
  const [owners, setOwners] = useState([]);

  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} /> {/* Home.js now shows at /home */}
        <Route path="/homepage" element={<HomePage />} /> {/* HomePage.js at /homepage */}
        <Route path="/detail/:category/:type" element={<DetailPage />} /> {/* DetailPage */}
        <Route path="/aboutus" element={<AboutUs owners={owners} setOwners={setOwners} />} />
        <Route path="/owner/new" element={<OwnerForm owners={owners} setOwners={setOwners} />} />
        <Route path="/owner/:id" element={<OwnerForm owners={owners} setOwners={setOwners} />} />
        <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} /> {/* About.js page */}
          <Route path="/contact" element={<ContactBooking />} />

      </Routes>
    </div>
  );
}

export default App;
