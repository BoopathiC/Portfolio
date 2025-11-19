import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  
  const toggleMenu = () => {
    setIsMobile(!isMobile);
  };
  
const handleNavigation = (target) => {
  setIsMobile(false);

  if (target.startsWith("#")) {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
      }, 200);
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    }
    return;
  }

  navigate(target);

  setTimeout(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 100);
};

  
  return (
    <nav className="navbar">
      <div className="logo">Boopathi's Design Den</div>
      <div className="hamburger" onClick={toggleMenu}>
        {isMobile ? <FaTimes /> : <FaBars />}
      </div>
      
      {isMobile && (
        <div className="overlay">
          <ul className="full-screen-nav">
            <li onClick={() => handleNavigation('#home')}>Home</li>
            <li onClick={() => handleNavigation('#about')}>About</li>
            <li onClick={() => handleNavigation('#skills')}>Skills</li>
            <li onClick={() => handleNavigation('#contact')}>Contact</li>
            <li onClick={() => handleNavigation('/EducationSection')}>Education</li>
            <li onClick={() => handleNavigation('/ProjectsSection')}>Projects</li>
          </ul>
        </div>
      )}
      
      <ul className="nav-links">
        <li onClick={() => handleNavigation('#home')}>Home</li>
        <li onClick={() => handleNavigation('#about')}>About</li>
        <li onClick={() => handleNavigation('#skills')}>Skills</li>
        <li onClick={() => handleNavigation('#contact')}>Contact</li>
        <li onClick={() => handleNavigation('/EducationSection')}>Education</li>
        <li onClick={() => handleNavigation('/ProjectsSection')}>Projects</li>
      </ul>
    </nav>
  );
};

export default Navbar;