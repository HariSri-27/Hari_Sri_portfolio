import React from 'react';
import { Building2, Calendar, MapPin, Check } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Experience = () => {
  return (
    <section className="experience-section" id="experience">
      <div className="section-watermark">EXPERIENCE</div>
      <div className="container">

        <div className="section-header">
          <div className="section-badge">Work History</div>
          <h2 className="section-title">Internship <span className="blue-highlight">Experience</span></h2>
          <p className="section-subtitle">
            Real-world training in web development, enterprise IT support, and Android app architecture.
          </p>
        </div>

        <div className="experience-grid">
          {portfolioData.internships.map((item, idx) => (
            <div className="experience-card" key={idx}>
              <div>
                <div className="exp-header">
                  <h3 className="exp-role">{item.role}</h3>
                  <div className="exp-company">
                    <Building2 size={16} />
                    {item.company}
                  </div>
                  <div className="exp-meta">
                    <span><Calendar size={14} /> {item.duration}</span>
                    <span><MapPin size={14} /> {item.location}</span>
                  </div>
                </div>

                <ul className="exp-bullets">
                  {item.responsibilities.map((bullet, bIdx) => (
                    <li key={bIdx}>
                      <Check size={16} />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="exp-skills-tags">
                {item.skills.map((skill, sIdx) => (
                  <span className="tech-tag" key={sIdx}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
