import React from 'react';
import { 
  Code, Globe, Database, Cpu, Sparkles, BookOpen, Users, 
  Terminal, Coffee, FileCode, Layout, Palette, Zap, Server, 
  Layers, MapPin, Radio, Activity, Code2, Eye, Folder, Cloud, 
  GitBranch, Smartphone, GitMerge, Box, HardDrive, CheckCircle, 
  Network, Check, Clock, Award 
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Skills = () => {
  const iconLookup = {
    Code: <Code size={22} />,
    Globe: <Globe size={22} />,
    Database: <Database size={22} />,
    Cpu: <Cpu size={22} />,
    Sparkles: <Sparkles size={22} />,
    BookOpen: <BookOpen size={22} />,
    Users: <Users size={22} />,
    Terminal: <Terminal size={16} />,
    Coffee: <Coffee size={16} />,
    FileCode: <FileCode size={16} />,
    Layout: <Layout size={16} />,
    Palette: <Palette size={16} />,
    Zap: <Zap size={16} />,
    Server: <Server size={16} />,
    Layers: <Layers size={16} />,
    MapPin: <MapPin size={16} />,
    Radio: <Radio size={16} />,
    Activity: <Activity size={16} />,
    Code2: <Code2 size={16} />,
    Eye: <Eye size={16} />,
    Folder: <Folder size={16} />,
    Cloud: <Cloud size={16} />,
    GitBranch: <GitBranch size={16} />,
    Smartphone: <Smartphone size={16} />,
    GitMerge: <GitMerge size={16} />,
    Box: <Box size={16} />,
    HardDrive: <HardDrive size={16} />,
    CheckCircle: <CheckCircle size={16} />,
    Network: <Network size={16} />,
    Check: <Check size={16} />,
    Clock: <Clock size={16} />,
    Award: <Award size={16} />,
  };

  return (
    <section className="skills-section" id="skills">
      <div className="section-watermark">SKILLS</div>
      <div className="container">

        <div className="section-header">
          <div className="section-badge">Technical Competencies</div>
          <h2 className="section-title">Skills & <span className="blue-highlight">Tooling</span></h2>
          <p className="section-subtitle">
            Authentic skills and frameworks derived directly from coursework, academic projects, and internships.
          </p>
        </div>

        <div className="skills-categories-grid">
          {portfolioData.skillCategories.map((cat, idx) => (
            <div className="skill-category-card" key={idx}>
              <div className="skill-category-header">
                <div className="skill-cat-icon">
                  {iconLookup[cat.icon] || <Layers size={22} />}
                </div>
                <h3 className="skill-cat-title">{cat.category}</h3>
              </div>
              <div className="skill-items-list">
                {cat.skills.map((skill, sIdx) => (
                  <div className="skill-pill" key={sIdx}>
                    {iconLookup[skill.icon] || <Code size={16} />}
                    <span>{skill.name}</span>
                    <span className="skill-level-tag">{skill.level}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
