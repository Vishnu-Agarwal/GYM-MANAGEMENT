import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Listen to scroll event
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 320) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="container-fluid p-0 nav-bar">
      <nav
        className="navbar navbar-expand-lg bg-none navbar-dark py-3 fixed-top"
        style={{ zIndex: 1030 }}
      >
        <Link to="/" className="navbar-brand">
          <h1
            className={`m-0 display-4 font-weight-bold text-uppercase ${
              scrolled ? "text-black" : "text-white"
            }`}
          >
            Gymnast
          </h1>
        </Link>

        {/* Toggle button */}
        <button
          type="button"
          className="navbar-toggler"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="navbar-toggler-icon" />
        </button>

        {/* Collapse Menu */}
        <div
          className={`collapse navbar-collapse justify-content-between ${
            isOpen ? "show" : ""
          }`}
          id="navbarCollapse"
        >
          <div className="navbar-nav ml-auto p-4 bg-secondary">
            <Link to="/" className="nav-item nav-link active">Home</Link>
            <Link to="/about" className="nav-item nav-link">About Us</Link>
            <Link to="/features" className="nav-item nav-link">Our Features</Link>
            <Link to="/classes" className="nav-item nav-link">Classes</Link>

            {/* Dropdown */}
            <div
              className={`nav-item dropdown ${isDropdownOpen ? "show" : ""}`}
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <Link
                to="#"
                className="nav-link dropdown-toggle"
                role="button"
                onClick={(e) => e.preventDefault()}
              >
                Pages
              </Link>
              <div
                className={`dropdown-menu text-capitalize ${
                  isDropdownOpen ? "show" : ""
                }`}
              >
                <Link to="/blog" className="dropdown-item">Blog Grid</Link>
                <Link to="/single" className="dropdown-item">Blog Detail</Link>
              </div>
            </div>

            <Link to="/contact" className="nav-item nav-link">Contact</Link>
            <Link to="/login" className="nav-item nav-link">Login</Link>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
