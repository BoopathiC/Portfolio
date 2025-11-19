import React, { useState, useEffect } from 'react';
import './EducationSection.css';

import govImage from './public/GOVV.png';
import skctImage from './public/SKCT.webp';
import eduImage from './public/boopathi.png';
import certificationImage1 from './public/hackerank.png';
import certificationImage2 from './public/coursera.png';
import certificationImage3 from './public/udemy.webp';
import certificationImage4 from './public/cognitive.png';
import certificationImage5 from './public/nptel.png';
import certificationImage6 from './public/csc.png';

const EducationExperienceSection = () => {
  const [activeTab, setActiveTab] = useState('internships');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const education = [
    {
      id: 1,
      degree: "SSLC  2018-2019",
      institution: "Government Higher Secondary School ",
      period: "2018-2019",
      description: "Secured a commendable score of 83.2% during my SSLC years.",
      image: govImage
    },
    {
      id: 2,
      degree: "HSC  2020-2021",
      institution: "Government Higher Secondary School",
      period: "2020-2021",
      description: "Achieved an impressive score of 86.5% in Higher Secondary education.",
      image: govImage
    },
    {
      id: 3,
      degree: "BE ECE 2022-2026",
      institution: "Sri Krishna College of Technology",
      period: "2022-2026",
      description: "Currently pursuing a Bachelor of Engineering in Electronics and Communication Engineering with a CGPA of 7.",
      image: skctImage
    }
  ];

  const certifications = [
    { id: 1, title: "SQL Basic", provider: "HackerRank", image: certificationImage1 },
    { id: 2, title: "SQL Intermediate", provider: "HackerRank", image: certificationImage1 },
    { id: 3, title: "SQL Advanced", provider: "HackerRank", image: certificationImage1 },
    { id: 4, title: "HTML, CSS and JavaScript for Web Developers", provider: "Coursera", image: certificationImage2 },
    { id: 5, title: "Introduction to Data Analytics", provider: "Coursera", image: certificationImage2 },
    { id: 6, title: "The Ultimate SQL Bootcamp: Go From Zero to Hero", provider: "Udemy", image: certificationImage3 },
    { id: 10, title: "User Experience Design: Learn UI/UX App Design with Figma", provider: "Udemy", image: certificationImage3 },
    { id: 11, title: "Complete Figma Course: Web & Mobile Projects from Scratch", provider: "Udemy", image: certificationImage3 },
    { id: 12, title: "Learn HTML and CSS from Beginning to Advanced", provider: "Udemy", image: certificationImage3 },
    { id: 7, title: "SQL and Relational Databases 101 (provided by IBM)", provider: "Cognitive Class", image: certificationImage4 },
    { id: 8, title: "Moral Thinking: an Introduction to Values and Ethics", provider: "NPTEL", image: certificationImage5 },
    { id: 8, title: "Electronic Waste Management- Issues and Challenges", provider: "NPTEL", image: certificationImage5 },
    { id: 9, title: "Diploma in Computer Application (DCA)", provider: "Computer Software College", image: certificationImage6 }
  ];



  return (
    <section id="education-experience-section">
      <div className="education-hero">
        <div className="education-hero-content">
          <h1>Education & Qualifications</h1>
          <h2>Pursuing Excellence in Electronics and Communication</h2>
          <p>
            I come from a strong academic background that has helped shape both my technical skills and creative mindset.
            Beginning my journey at Government Higher Secondary School, I built a solid foundation during my SSLC and HSC years.
            I am now pursuing my Bachelor of Engineering in Electronics and Communication Engineering at
            Sri Krishna College of Technology, where I continue to learn, explore, and grow through hands-on projects,
            innovative thinking, and real-world applications.
          </p>
        </div>

        <div className="education-hero-image">
          <img src={eduImage} alt="Education Journey" />
        </div>
      </div>

      <div className="education-container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="accent-text">Education</span> Journey
          </h2>
        </div>

        <div className="timeline">
          {education.map((item) => (
            <div className="timeline-item" key={item.id}>
              <div className="timeline-image-container">
                <img src={item.image} alt={item.degree} className="timeline-image" />
              </div>

              <div className="timeline-content">
                <h3>{item.degree}</h3>
                <h4>{item.institution}</h4>

                {item.id === 1 && <p><strong>CGPA:</strong> 7.48</p>}
                {item.id === 2 && <p><strong>Percentage:</strong> 86.49%</p>}
                {item.id === 3 && <p><strong>Percentage:</strong> 83.2%</p>}
              </div>
            </div>
          ))}
        </div>

        <div className="experience-hero">
          <div className="experience-hero-content">
            <span className="section-badge">Professional Journey</span>
            <h1>Experience</h1>
            <div className="underline-animated"></div>
            <h2>Exploring Opportunities in Software Development, UI/UX Design, and Product Design</h2>

            <p>
              I have built a strong foundation in both technical and creative fields. Through various projects,
              I’ve gained hands-on experience in software development, UI/UX design, and product design,
              enabling me to create meaningful and impactful digital experiences.
            </p>

            <p>
              With over <span className="highlight">2 years of design and creative experience</span>, I specialize in creating visually appealing,
              user-focused interfaces and impactful visual content. I’m driven by a passion for building
              digital solutions that blend creativity, functionality, and seamless user experience.
            </p>
          </div>
        </div>

        <div className="section-header">
          <h2 className="section-title">
            Professional <span className="accent-text">Certifications</span>
          </h2>
        </div>

        <div className="certifications-grid">
          {certifications.map((cert) => (
            <div className="certification-card" key={cert.id}>
              <div className="certification-front">
                <div className="certification-image-container">
                  <img src={cert.image} alt={cert.title} />
                </div>
                <div className="certification-content">
                  <h3>{cert.title}</h3>
                  <p className="certification-provider">{cert.provider}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationExperienceSection;
