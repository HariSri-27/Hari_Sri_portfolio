import React from 'react';
import { Award, Cpu, ShieldCheck, Database, Terminal, HardDrive, BadgeCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Certifications = () => {
  const iconLookup = {
    Cpu: <Cpu size={22} />,
    ShieldCheck: <ShieldCheck size={22} />,
    Database: <Database size={22} />,
    Terminal: <Terminal size={22} />,
    HardDrive: <HardDrive size={22} />,
  };

  return (
    <section className="certs-section" id="certifications">
      <div className="section-watermark">CERTIFICATES</div>
      <div className="container">

        <div className="section-header">
          <div className="section-badge">Professional Growth</div>
          <h2 className="section-title">Certifications & <span className="blue-highlight">Badges</span></h2>
          <p className="section-subtitle">
            Recognized credentials earned from IBM, Microsoft, Cisco, MongoDB, and NPTEL.
          </p>
        </div>

        <div className="certs-grid">
          {portfolioData.certifications.map((cert, idx) => (
            <div className="cert-card" key={idx}>
              <div>
                <div className="cert-header">
                  <div className="cert-icon-box">
                    {iconLookup[cert.icon] || <Award size={22} />}
                  </div>
                  <div>
                    <h3 className="cert-title">{cert.title}</h3>
                    <div className="cert-issuer">
                      {cert.issuer} {cert.year ? `(${cert.year})` : ''}
                    </div>
                  </div>
                </div>
                <p className="cert-desc">{cert.description}</p>
              </div>

              <div className="cert-footer">
                <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  {cert.category}
                </span>
                <span className="cert-verified-badge">
                  <BadgeCheck size={15} /> Verified
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
