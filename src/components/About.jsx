import React from 'react';
import { Brain, Layout, Cpu, ShieldCheck, Quote } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const About = () => {
  const iconMap = {
    Brain: <Brain size={20} />,
    Layout: <Layout size={20} />,
    Cpu: <Cpu size={20} />,
    ShieldCheck: <ShieldCheck size={20} />,
  };

  return (
    <section className="about-section" id="about">
      <div className="section-watermark">ABOUT ME</div>
      <div className="container">
        
        <div className="section-header">
          <div className="section-badge">Background & Philosophy</div>
          <h2 className="section-title">ABOUT <span className="blue-highlight">ME.</span></h2>
          <p className="section-subtitle">
            Blending technical depth with creative problem-solving across software, hardware, and data.
          </p>
        </div>

        <div className="about-grid">
          {/* Left Column: Circular Portrait with Glowing Halo */}
          <div className="about-portrait-col">
            <div className="about-aura-circle"></div>
            <div className="about-circle-frame">
              <div className="about-circle-inner">
                <img
                  src={portfolioData.personal.profileImage}
                  alt="S. Hari Sri"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Narrative, Focus Cards, Quote */}
          <div className="about-info-col">
            <p className="about-intro-text">
              I'm a Computer Science Engineering student at Achariya College of Engineering Technology with a 9.05 CGPA, driven by a passion for building intelligent systems and impactful digital experiences. I specialize in web development, IoT solutions, and AI-based applications—turning complex technical requirements into human-centered, reliable solutions.
            </p>

            <div className="focus-cards-grid">
              {portfolioData.highlights.map((item, idx) => (
                <div className="focus-card" key={idx}>
                  <div className="focus-card-header">
                    <div className="focus-icon-box">
                      {iconMap[item.icon] || <Cpu size={20} />}
                    </div>
                    <h4 className="focus-card-title">{item.title}</h4>
                  </div>
                  <p className="focus-card-desc">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="quote-card">
              <div className="quote-icon">
                <Quote size={24} />
              </div>
              <div className="quote-text">
                “Whether I'm developing a full-stack platform, designing an IoT life-safety prototype, or training a vision model—I love the process of thinking deeply and building technology that creates real impact.”
              </div>
              <div className="quote-dots-accent">
                <span></span><span></span><span></span>
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Counter Row */}
        <div className="stats-counter-row">
          {portfolioData.stats.map((stat, idx) => (
            <div className="stat-item" key={idx}>
              <div className="stat-number">{stat.value}{stat.suffix}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
