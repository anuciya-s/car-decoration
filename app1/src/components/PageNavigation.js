import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const pages = ["/home", "/aboutus", "/gallery", "/about", "/contact"];

function PageNavigation() {
  const navigate = useNavigate();
  const location = useLocation();

  const currentIndex = pages.indexOf(location.pathname);

  const goBack = () => {
    if (currentIndex > 0) navigate(pages[currentIndex - 1]);
  };

  const goForward = () => {
    if (currentIndex < pages.length - 1) navigate(pages[currentIndex + 1]);
  };

  return (
    <div
      style={{
        position: "fixed",
        top: "50%",
        left: "10px",
        right: "10px",
        display: "flex",
        justifyContent: "space-between",
        width: "90%",
        zIndex: 1000,
      }}
    >
      <button
        onClick={goBack}
        disabled={currentIndex === 0}
        style={{
          fontSize: "2rem",
          background: "transparent",
          border: "none",
          cursor: currentIndex === 0 ? "not-allowed" : "pointer",
        }}
      >
        <FaArrowLeft />
      </button>

      <button
        onClick={goForward}
        disabled={currentIndex === pages.length - 1}
        style={{
          fontSize: "2rem",
          background: "transparent",
          border: "none",
          cursor: currentIndex === pages.length - 1 ? "not-allowed" : "pointer",
        }}
      >
        <FaArrowRight />
      </button>
    </div>
  );
}

export default PageNavigation;
