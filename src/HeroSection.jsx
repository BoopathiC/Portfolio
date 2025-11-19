import React, { useEffect } from 'react';
import './HeroSection.css';
import { FaPaintBrush, FaTrademark, FaLaptopCode,FaInstagram, FaPhoneAlt, FaEnvelope, FaCamera, FaEdit, FaPhotoVideo } from "react-icons/fa";
import profileImage from './public/boopathi.png';
import htmlImage from './public/html5.svg';
import cssImage from './public/css.svg';
import reactImage from './public/reactjs-icon.svg';
import sqlImage from './public/mysql-original.svg';
import cppImage from './public/c++.png';
import javaImage from './public/java-original.svg';
import gitImage from './public/git1.png';
import figmaImage from './public/figma-icon.svg';
import canvaImage from './public/canva-icon.svg';
import capcutImage from './public/capcut.jpg';
import Image1 from './public/photo.png';
import Image2 from './public/contact.png';
import { Link } from 'react-router-dom';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const handleSubmit = (event) => {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    
    alert(`Thank you ${name}! Your message has been received.\n\nWe'll contact you at ${email} regarding: "${subject}"`);
    document.getElementById('contactForm').reset();
    
    // Option 2: If you have a backend API endpoint
    // fetch('https://your-api-endpoint.com/contact', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     name,
    //     email,
    //     subject,
    //     message
    //   }),
    // })
    // .then(response => response.json())
    // .then(data => {
    //   alert('Thank you! Your message has been sent.');
    //   document.getElementById('contactForm').reset();
    // })
    // .catch((error) => {
    //   alert('Sorry, we couldn\'t send your message. Please try again later.');
    //   console.error('Error:', error);
    // });
  };
  return (
    <div>
      {/* Hero Section */}
      <section id='home'>
        <div className="hero-section">
          <div className="hero-content">
            <h1><span id='h'>Hello, I'm </span><br /><span id='hh'>Boopathi C</span></h1>
            <h2 id='ss'>Designer &<br /> Developer</h2>
            <p id='ss'>
              <span id='ss'>Designing pixels and coding dreams into digital reality!</span><br />
              Let's make the web a more beautiful and functional place,<br /> one line of code at a time.
            </p>
            <div className="buttons">
<a href="mailto:boopathicec@gmail.com">
  <button className="hire-me">Hire Me</button>
</a>
<a href="/BoopathiC_Resume.pdf" download="BoopathiC_Resume.pdf">
  <button className="download-resume">Download Resume</button>
</a>

            </div>
          </div>
          <div className="hero-image">
            <img src={profileImage} alt="Profile" />
          </div>
          <div className="experience-stats">
            <div className="stat">
              <h3>2+</h3>
              <p id='ss'>Years Of Experience</p>
            </div>
            <div className="stat">
              <h3>8+</h3>
              <p id='ss'>Projects Completed</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about">
        <div className="about">
          <div className="about-header">
            <h3 id='abme'>About me</h3>
            <h2>Creating Digital Experiences with Design,<br></br> Code & Creative Media</h2>
<p id='aaa'>
Step into the digital world with confidence, guided by a multi-skilled creator.<br />
With expertise in software development, UI/UX design, product design,<br />
video editing, and photography, I craft meaningful and visually engaging<br />
experiences that bring ideas to life. Let’s collaborate and create something<br />
professional, impactful, and uniquely yours!
</p>
          </div>
          <div className="about-content">
            <div className="about-box">
              <ul className="flex-container">
                <li className="tick-item">Web Development</li>
                <li className="tick-item">Product Designing</li>
                <li className="tick-item">Branding & Design</li>
                <li className="tick-item">Graphic Designing</li>
              </ul>

              <div className="contact-info">
                <p>Email Me: <a href="mailto:cboopathipnr@gmail.com">cboopathipnr@gmail.com</a></p>
                {/* <p>Make A Call: <a href="tel:+919025550735">+91 90255 50735</a></p> */}
              </div>
            </div>
            <div className="about-img">
              <div className="external-links">
                <a href="https://github.com/BoopathiC" className="github-link">View Projects on GitHub</a>
                <a href="https://www.linkedin.com/in/boopathi-c-168630258/" className="linkedin-link">Visit on LinkedIn</a>
              </div>
              <img src={Image1} alt="Profile" />
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Section */}
      <div className="marquee">
        <div className="marquee-content">
          <FaPaintBrush style={{ marginRight: "6px", marginLeft: "30px" }} /> DESIGNING 
          <FaLaptopCode style={{ marginRight: "6px", marginLeft: "30px" }} /> WEB DESIGN
          <FaLaptopCode style={{ marginRight: "6px", marginLeft: "30px" }} /> PRODUCT DESIGN
          <FaLaptopCode style={{ marginRight: "6px", marginLeft: "30px" }} /> UI-UX DESIGN
          <FaLaptopCode style={{ marginRight: "6px", marginLeft: "30px" }} /> FRONTEND DEVELOPMENT
          <FaLaptopCode style={{ marginRight: "6px", marginLeft: "30px" }} /> WEB DEVELOPMENT
          <FaTrademark style={{ marginRight: "6px", marginLeft: "30px" }} /> Branding 
          <FaPhotoVideo style={{ marginRight: "6px", marginLeft: "30px" }} /> VIDEO EDITING
          <FaCamera style={{ marginRight: "6px", marginLeft: "30px" }} /> Photography
        </div>
      </div>

      {/* Skills Section */}
      <section id="skills">
        <div className="skills-section">
          <div className="skills-container">
            <div className="skills-header">
              <h3 id='ids'>My Skills</h3>
              <h2 id='aaa'>
                Let's Explore my Skills & Experience
              </h2>
              <p id='aaa'>
               I’m passionate about building meaningful digital experiences across multiple creative and technical domains. My interests 
               span software development, UI/UX design, product design, video editing, and photography
               allowing me to craft solutions that blend functionality, aesthetics, and human-centered design.


              </p>
              <button 
  className="learn-more-btn" 
  onClick={() => handleNavigation('/ProjectsSection')}
>
  Learn More <span>&rarr;</span>
</button>


            </div>

            <div className="skills-grid">
              <div className="skill-card">
                <div className="skill-content">
                  <img src={htmlImage} alt="HTML" />
                  <h3>HTML</h3>
                  <div className="progress-bar">
                    <div className="progress" style={{ width: '95%' }}></div>
                  </div>
                  <span>95%</span>
                </div>
              </div>
              <div className="skill-card">
                <div className="skill-content">
                  <img src={cssImage} alt="CSS" />
                  <h3>CSS</h3>
                  <div className="progress-bar">
                    <div className="progress" style={{ width: '83%' }}></div>
                  </div>
                  <span>83%</span>
                </div>
              </div>
            
              <div className="skill-card">
                <div className="skill-content">
                  <img src={reactImage} alt="React JS" />
                  <h3>React JS</h3>
                  <div className="progress-bar">
                    <div className="progress" style={{ width: '88%' }}></div>
                  </div>
                  <span>88%</span>
                </div>
              </div>
              <div className="skill-card">
                <div className="skill-content">
                  <img src={sqlImage} alt="MySQL" />
                  <h3>SQL</h3>
                  <div className="progress-bar">
                    <div className="progress" style={{ width: '90%' }}></div>
                  </div>
                  <span>90%</span>
                </div>
              </div>
                 <div className="skill-card">
                <div className="skill-content">
                  <img src={javaImage} alt="Java" />
                  <h3>Java</h3>
                  <div className="progress-bar">
                    <div className="progress" style={{ width: '80%' }}></div>
                  </div>
                  <span>80%</span>
                </div>
              </div>
              <div className="skill-card">
                <div className="skill-content">
                  <img src={cppImage} alt="C++"  height="500px" width="90px"/>
                  <h3>C++</h3>
                  <div className="progress-bar">
                    <div className="progress" style={{ width: '85%' }}></div>
                  </div>
                  <span>85%</span>
                </div>
              </div>
           
              <div className="skill-card">
                <div className="skill-content">
                  <img src={figmaImage} alt="Figma" />
                  <h3>Figma</h3>
                  <div className="progress-bar">
                    <div className="progress" style={{ width: '75%' }}></div>
                  </div>
                  <span>75%</span>
                </div>
              </div>
              <div className="skill-card">
                <div className="skill-content">
                  <img src={gitImage} alt="Git" />
                  <h3>Git</h3>
                  <div className="progress-bar">
                    <div className="progress" style={{ width: '90%' }}></div>
                  </div>
                  <span>90%</span>
                </div>
              </div>
              <div className="skill-card">
                <div className="skill-content">
                  <img src={canvaImage} alt="Canva" />
                  <h3>Canva</h3>
                  <div className="progress-bar">
                    <div className="progress" style={{ width: '70%' }}></div>
                  </div>
                  <span>70%</span>
                </div>
              </div>
               <div className="skill-card">
                <div className="skill-content">
                  <img src={capcutImage} alt="Canva" />
                  <h3>Capcut</h3>
                  <div className="progress-bar">
                    <div className="progress" style={{ width: '70%' }}></div>
                  </div>
                  <span>70%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
{/* Contact Section */}
<section id="contact">
  <div className="contact-section">
    <div className="contact-container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      
      {/* Left side content */}
      <div className="contact-content" style={{ flex: 1 }}>
        <div className="contact-header" style={{ textAlign: 'left', marginRight: '40px' }}>
          <h3 id="contact-heading">Contact Me</h3>
          <h2>Let's Connect & Make Something <span className="highlight">Amazing</span> Together</h2>

          <p>
            Looking to build something impactful or explore a creative collaboration? 
            I’m always open to connecting and discussing new ideas. 
            Feel free to reach out - let’s create something meaningful together!
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {/* Instagram */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <a 
                href="https://www.instagram.com/_thamizh_3" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ fontSize: '28px', color: '#E1306C' }}
              >
                <FaInstagram />
              </a>

              <p>
                <a
                  href="https://www.instagram.com/_thamizh_3"
                  style={{
                    margin: 0,
                    background: 'linear-gradient(45deg, #F58529, #DD2A7B, #8134AF, #515BD4)',
                    WebkitBackgroundClip: 'text',
                    color: 'transparent',
                    fontWeight: '600'
                  }}
                >
                  thamizh_3
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right side image */}
      {/* <div 
        className="contact-image" 
        style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'right',
          alignItems: 'center'
        }}
      >
        <img 
          src={Image2} 
          alt="Profile"
          style={{
            width: "480px",
            height: "680",
           
          }}
        />
      </div> */}

    </div>
  </div>
</section>






      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            <h2>Boopathi C</h2>
            <p>Designer & Developer</p>
          </div>
          
          <div className="footer-links">
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Services</h4>
              <ul>
                <li>Web Development</li>
                <li>UI/UX Design</li>
                <li>Branding</li>
                <li>Graphic Design</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Boopathi C. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;