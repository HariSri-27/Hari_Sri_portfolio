import React, { useState, useEffect } from 'react';
import { FileText, Briefcase, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Hero = () => {
  const roles = portfolioData.personal.roles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && charIndex < currentRole.length) {
      timeout = setTimeout(() => setCharIndex(charIndex + 1), 90);
    } else if (!isDeleting && charIndex === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex(charIndex - 1), 40);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((roleIndex + 1) % roles.length);
      timeout = setTimeout(() => {}, 400);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex, roles]);

  return (
    <section className="hero-section" id="home">
      <div className="hero-watermark">PORTFOLIO</div>
      <div className="container">
        <div className="hero-grid">
          
          {/* Left Content */}
          <div className="hero-content">
            <div className="section-badge">
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#38bdf8', boxShadow: '0 0 10px #38bdf8', display: 'inline-block' }}></span>
              Available for Engineering & Developer Roles
            </div>

            <h2 className="hero-greeting">Hi I'm</h2>
            <h1 className="hero-name">Hari Sri</h1>
            <h3 className="hero-fullname-sub">S.</h3>

            <div className="hero-typing-wrapper">
              <span className="hero-typing-prefix">&gt;</span>
              <span className="hero-typing-text">
                {roles[roleIndex].substring(0, charIndex)}
              </span>
            </div>

            <p className="hero-bio">
              {portfolioData.personal.objective}
            </p>

            <div className="hero-cta-group">
              <a
                href={portfolioData.personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="S_Hari_Sri_Resume.pdf"
                className="btn btn-outline"
              >
                <FileText size={18} /> View Resume
              </a>
              <a href="#projects" className="btn btn-primary">
                <Briefcase size={18} /> View Projects
              </a>
            </div>

            <div className="hero-socials">
              <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="social-icon-btn" title="Navigate to GitHub">
                <Github size={20} />
              </a>
              <a href={portfolioData.personal.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon-btn" title="Navigate to LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href={`mailto:${portfolioData.personal.email}`} className="social-icon-btn" title="Email Me">
                <Mail size={20} />
              </a>
              <a href={`tel:${portfolioData.personal.phone.replace(/[^0-9]/g, '')}`} className="social-icon-btn" title="Call">
                <Phone size={20} />
              </a>
            </div>
          </div>

          {/* Right Portrait */}
          <div className="hero-image-wrapper">
            <div className="hero-image-halo"></div>
            <div className="hero-image-card">
              <img
                src={portfolioData.personal.profileImage}
                alt="S. Hari Sri - Computer Science Engineering Student"
              />
              <div className="hero-image-badge">
                <div>
                  <div className="badge-label">Academic Standing</div>
                  <div className="badge-val">9.05 / 10 CGPA</div>
                </div>
                <div className="badge-val">
                  <span className="status-dot"></span> Active
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
