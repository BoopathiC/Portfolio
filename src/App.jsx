import React from 'react';
import { HashRouter as Router, Route, Routes } from 'react-router-dom'; // Use HashRouter for deep linking


import Navbar from './Navbar';
import HeroSection from './HeroSection';
import EducationSection from './EducationSection';
import ProjectsSection from './ProjectsSection';

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HeroSection />} /> {/* Main page with sections like Home, About, Skills */}
        <Route path="/EducationSection" element={<EducationSection />} /> {/* Separate Education section page */}
        <Route path="/ProjectsSection" element={<ProjectsSection />} /> {/* Separate Education section page */}
      </Routes>
    </Router>
  );
};

export default App;
