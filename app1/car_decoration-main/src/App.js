import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./HomePage";
import DetailPage from "./DetailPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/detail/:category/:type" element={<DetailPage />} />
      </Routes>
    </Router>
  );
}

export default App;
