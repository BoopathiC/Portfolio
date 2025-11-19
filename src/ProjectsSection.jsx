import React, { useState } from 'react';
import './ProjectsSection.css';
import heroImage from './public/photo4.png';
import adidasImage from './public/Adidas ff.png';
import nikeImage from './public/NIKE.png';
import pumaImage from './public/Puma.png';
import pizzaImage from './public/PIZZA.png';
import skinImage from './public/Skin Care.png';
import g1Image from './public/g1.png';
import g3Image from './public/g3.png';
import g4Image from './public/g4.png';
import g5Image from './public/g5.png';
import g6Image from './public/g6.png';
import g2Image from './public/g2.png';
import g8Image from './public/g8.png';
import raggingawarenessImage from './public/Ragging awareness.png';
import tea1Image from './public/tea adv.png';
import tea2Image from './public/tea adv2.png';
import tea3Image from './public/tea adv3.png';

const ProjectsSection = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  const handleCloseImage = () => {
    setSelectedImage(null);
  };

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <div className="projects-header">
          <div className="heading-container">
            <h1>Projects</h1>
            <h2>Exploring Creativity in UI/UX, Web Development, and Graphics Design</h2>
            <p>
              Through my projects, I have developed a diverse set of skills, from creating visual designs that speak to the user, 
              developing responsive websites, and designing intuitive user interfaces. Below are some of the projects I've worked on in these fields.
            </p>
          </div>
          <div className="image-container">
            <img src={heroImage} alt="Projects Image" />
          </div>
        </div>

        <div className="projects-details">
          <details>
            <summary>Web Development Projects</summary>
            <div className="web-development-boxes">

              <div className="web-development-box">
                <div className="project-left">
                  <p className="project-date">2023</p>
                </div>
                <div className="project-right">
                  <div className="project-info">
                    <h3>Bookery</h3>
                    <p>
                      E-learning website for online book purchase and reading.<br/>
                      <b>Technologies: </b> HTML, CSS, JavaScript, Bootstrap
                    </p>
                    <p className="project-location">
                      <b><a href="" target="_blank" rel="noopener noreferrer">Link</a></b>
                    </p>
                  </div>
                </div>
              </div>

              <div className="web-development-box">
                <div className="project-left">
                  <p className="project-date">2024</p>
                </div>
                <div className="project-right">
                  <div className="project-info">
                    <h3>Virtual Art Gallery</h3>
                    <p>
                      Platform for showcasing, buying, and selling digital artworks through a structured gallery interface.<br/>
                      <b>Technologies: </b>React, Material UI, CSS
                    </p>
                    <p className="project-location">
                      <b><a href="https://virtual-artgallery.netlify.app" target="_blank" rel="noopener noreferrer">Link</a></b>
                    </p>
                  </div>
                </div>
              </div>

              <div className="web-development-box">
                <div className="project-left">
                  <p className="project-date">2024</p>
                </div>
                <div className="project-right">
                  <div className="project-info">
                    <h3>MedTrack</h3>
                    <p>
                      Full-stack hospital management system with patient, doctor, and admin modules for efficient record and schedule management.<br/>
                      <b>Technologies: </b>MongoDB, Express.js, React.js, Node.js (MERN Stack)
                    </p>
                    <p className="project-location">
                      <b><a href="" target="_blank" rel="noopener noreferrer">Link</a></b>
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </details>

          <details>
            <summary>UI/UX Design Projects</summary>
            <div className="uiux-projects-boxes">

              <div className="uiux-project-box">
                <div className="project-left">
                  <p className="project-date">2024</p>
                </div>
                <div className="project-right">
                  <div className="project-info">
                    <h3>Foodie</h3>
                    <p>Tools Used: Figma, Canva</p>
                    <p className="project-location">
                      <b><a href="https://www.behance.net/gallery/237898405/Foodie-UIUX-Design" target="_blank" rel="noopener noreferrer">Link</a></b>
                    </p>  
                  </div>
                </div>
              </div>

              <div className="uiux-project-box">
                <div className="project-left">
                  <p className="project-date">2024</p>
                </div>
                <div className="project-right">
                  <div className="project-info">
                    <h3>Grocery</h3>
                    <p>Tools Used: Figma, Canva</p>
                    <p className="project-location">
                      <b><a href="https://www.behance.net/gallery/237898615/Grocery-UIUX-Design" target="_blank" rel="noopener noreferrer">Link</a></b>
                    </p>  
                  </div>
                </div>
              </div>

              <div className="uiux-project-box">
                <div className="project-left">
                  <p className="project-date">2024</p>
                </div>
                <div className="project-right">
                  <div className="project-info">
                    <h3>RideXpert</h3>
                    <p>Tools Used: Figma, Canva</p>
                    <p className="project-location">
                      <b><a href="https://www.behance.net/gallery/238631823/RideXpert-Figma" target="_blank" rel="noopener noreferrer">Link</a></b>
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </details>

          <details>
            <summary>Graphics Design Projects</summary>
            <div className="graphics-design-boxes">

              <div className="graphics-design-box">
                <div className="project-left">
                  <p className="project-date">August 2024</p>
                  <p className="project-location">Freelance</p>
                </div>
                <div className="project-right">
                  <div className="project-info">
                    <div className="image-gallery">
                      <img src={adidasImage} alt="Adidas Design" onClick={() => handleImageClick(adidasImage)} />
                      <img src={nikeImage} alt="Nike Design" onClick={() => handleImageClick(nikeImage)} />
                      <img src={pumaImage} alt="Puma Design" onClick={() => handleImageClick(pumaImage)} />
                      <img src={pizzaImage} alt="Pizza Design" onClick={() => handleImageClick(pizzaImage)} />
                      <img src={skinImage} alt="Skin Care Design" onClick={() => handleImageClick(skinImage)} />
                      <img src={g3Image} alt="Skin Care Design" onClick={() => handleImageClick(g3Image)} />
                      <img src={g2Image} alt="Skin Care Design" onClick={() => handleImageClick(g2Image)} />
                      <img src={raggingawarenessImage} alt="Ragging Awareness Design" onClick={() => handleImageClick(raggingawarenessImage)} />
                      <img src={g8Image} alt="Skin Care Design" onClick={() => handleImageClick(g8Image)} />
                      <img src={g6Image} alt="Skin Care Design" onClick={() => handleImageClick(g6Image)} />
                      <img src={g5Image} alt="Skin Care Design" onClick={() => handleImageClick(g5Image)} />
                      <img src={g1Image} alt="Skin Care Design" onClick={() => handleImageClick(g1Image)} />
                      <img src={tea1Image} alt="Tea Advertisement 1" onClick={() => handleImageClick(tea1Image)} />
                      <img src={tea2Image} alt="Tea Advertisement 2" onClick={() => handleImageClick(tea2Image)} />
                      <img src={tea3Image} alt="Tea Advertisement 3" onClick={() => handleImageClick(tea3Image)} />
                      <img src={g4Image} alt="Skin Care Design" onClick={() => handleImageClick(g4Image)} />
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </details>
        </div>
      </div>

      {selectedImage && (
        <div className="image-popup" onClick={handleCloseImage}>
          <div className="image-popup-content">
            <img src={selectedImage} alt="Selected Image" />
            <button className="close-button" onClick={handleCloseImage}>Close</button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectsSection;
