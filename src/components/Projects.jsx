import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

export const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = filter === 'all'
    ? portfolioData.projects
    : portfolioData.projects.filter(p => 
        p.category.toLowerCase().includes(filter.toLowerCase()) || 
        p.tag.toLowerCase().includes(filter.toLowerCase())
      );

  return (
    <section className="projects-section" id="projects">
      <div className="section-watermark">PROJECTS</div>
      <div className="container">

        <div className="section-header">
          <div className="section-badge">Academic & Technical Projects</div>
          <h2 className="section-title">Featured <span className="blue-highlight">Projects</span></h2>
          <p className="section-subtitle">
            Real academic projects with descriptions directly from my resume.
          </p>
        </div>

        {/* Filters */}
        <div className="project-filters">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Projects
          </button>
          <button
            className={`filter-btn ${filter === 'blockchain' ? 'active' : ''}`}
            onClick={() => setFilter('blockchain')}
          >
            Blockchain
          </button>
          <button
            className={`filter-btn ${filter === 'iot' ? 'active' : ''}`}
            onClick={() => setFilter('iot')}
          >
            IoT
          </button>
          <button
            className={`filter-btn ${filter === 'web' ? 'active' : ''}`}
            onClick={() => setFilter('web')}
          >
            Web Development
          </button>
          <button
            className={`filter-btn ${filter === 'yolo' ? 'active' : ''}`}
            onClick={() => setFilter('yolo')}
          >
            AI / YOLOv8
          </button>
        </div>

        {/* Grid (Code column removed) */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div className="project-card" key={project.id}>
              <div>
                <div className="project-card-header">
                  <span className="project-badge">{project.badge}</span>
                  <span className="project-status">
                    <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#38bdf8', boxShadow: '0 0 8px #38bdf8', display: 'inline-block' }}></span>
                    {project.status}
                  </span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-summary">{project.summary}</p>
                <div className="project-tech-stack">
                  {project.technologies.slice(0, 5).map((tech, idx) => (
                    <span className="tech-tag" key={idx}>{tech}</span>
                  ))}
                  {project.technologies.length > 5 && (
                    <span className="tech-tag">+{project.technologies.length - 5} more</span>
                  )}
                </div>
              </div>

              <div className="project-card-actions">
                <button
                  className="project-view-btn"
                  onClick={() => setSelectedProject(project)}
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    padding: '10px 16px',
                    background: 'rgba(37,99,235,0.15)',
                    border: '1px solid rgba(59,130,246,0.35)',
                    borderRadius: '9999px',
                  }}
                >
                  View Project Details <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Project Detail Modal */}
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}

      </div>
    </section>
  );
};
