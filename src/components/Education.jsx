import React from 'react';
import { GraduationCap, Award, Calendar, MapPin, BookOpen, School } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Education = () => {
  return (
    <section className="education-section" id="education">
      <div className="section-watermark">EDUCATION</div>
      <div className="container">

        <div className="section-header">
          <div className="section-badge">Academic Qualifications</div>
          <h2 className="section-title">Educational <span className="blue-highlight">Background</span></h2>
          <p className="section-subtitle">
            Academic qualifications extracted directly from resume.
          </p>
        </div>

        <div className="timeline">
          {portfolioData.education.map((edu, idx) => (
            <div className="timeline-item" key={idx}>
              <div className="timeline-dot"></div>
              <div className="timeline-card">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-title">{edu.degree}</h3>
                    <div className="timeline-institution">
                      {idx === 0 ? <GraduationCap size={18} /> : <School size={18} />}
                      {edu.institution}
                    </div>
                  </div>
                  <div className="timeline-badge">
                    <Award size={14} /> {edu.grade}
                  </div>
                </div>
                <div className="timeline-meta">
                  <span className="timeline-meta-item"><Calendar size={14} /> {edu.duration}</span>
                  <span className="timeline-meta-item"><MapPin size={14} /> {edu.location}</span>
                  <span className="timeline-meta-item"><BookOpen size={14} /> {edu.status}</span>
                </div>
                <p className="timeline-desc">
                  {edu.details}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
