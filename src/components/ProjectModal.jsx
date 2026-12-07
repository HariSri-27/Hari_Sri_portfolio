import React, { useEffect } from 'react';
import { X, FileText, CheckCircle2, Cpu } from 'lucide-react';

export const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal-overlay active" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <span className="modal-badge">{project.badge || project.tag}</span>
        <h2 className="modal-title">{project.title}</h2>

        <div className="modal-section-title">
          <FileText size={18} /> Project Description
        </div>
        <p className="modal-body-text">{project.summary}</p>

        <div className="modal-section-title">
          <CheckCircle2 size={18} /> Key Details (From Resume)
        </div>
        <ul className="modal-features-list">
          {project.features.map((feature, idx) => (
            <li key={idx}>
              <CheckCircle2 size={16} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="modal-section-title">
          <Cpu size={18} /> Technologies Used
        </div>
        <div className="project-tech-stack" style={{ marginBottom: 24 }}>
          {project.technologies.map((tech, idx) => (
            <span
              className="tech-tag"
              key={idx}
              style={{ background: 'rgba(37,99,235,0.18)', borderColor: 'rgba(59,130,246,0.35)', color: '#fff' }}
            >
              {tech}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <button
            className="btn btn-primary"
            onClick={onClose}
            style={{ padding: '10px 24px', fontSize: '0.9rem' }}
          >
            Close Overview
          </button>
        </div>
      </div>
    </div>
  );
};
