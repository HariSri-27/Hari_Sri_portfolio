import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-watermark">CONTACT</div>
      <div className="container">

        <div className="section-header" style={{ textAlign: 'center', marginBottom: 40 }}>
          <div className="section-badge">Reach Out</div>
          <h2 className="contact-main-heading">Get In Touch</h2>
          <h3 className="contact-sub-heading" style={{ color: 'var(--text-secondary)', fontWeight: 400, fontSize: '1.15rem', marginTop: 6 }}>
            Let's start a conversation — Click or tap to connect directly
          </h3>
        </div>

        {/* Direct Navigation Cards Grid (All icons share the exact same blue rounded-square background, size, and glow) */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 36px auto' }}>
          
          {/* Email Navigation Card */}
          <a
            href={`mailto:${portfolioData.personal.email}`}
            className="contact-card-item"
            title="Click to send email directly"
          >
            <div className="contact-card-icon-box">
              <Mail size={24} />
            </div>
            <div className="contact-card-content">
              <span className="contact-card-tag">EMAIL ME</span>
              <span className="contact-card-value" style={{ fontSize: '1.02rem', wordBreak: 'break-all' }}>
                {portfolioData.personal.email}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>
                Touch to send email &rarr;
              </span>
            </div>
          </a>

          {/* Contact / Phone Navigation Card */}
          <a
            href={`tel:${portfolioData.personal.phone.replace(/[^0-9]/g, '')}`}
            className="contact-card-item"
            title="Click to call directly"
          >
            <div className="contact-card-icon-box">
              <Phone size={24} />
            </div>
            <div className="contact-card-content">
              <span className="contact-card-tag">CONTACT / PHONE</span>
              <span className="contact-card-value" style={{ fontSize: '1.08rem' }}>
                {portfolioData.personal.phone}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>
                Touch to call directly &rarr;
              </span>
            </div>
          </a>

          {/* LinkedIn Navigation Card */}
          <a
            href={portfolioData.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card-item"
            title="Open LinkedIn Profile in new tab"
          >
            <div className="contact-card-icon-box">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
              </svg>
            </div>
            <div className="contact-card-content">
              <span className="contact-card-tag">LINKEDIN PROFILE</span>
              <span className="contact-card-value" style={{ fontSize: '1.02rem' }}>
                linkedin.com/in/hari-sri-s
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>
                Open LinkedIn in new tab &rarr;
              </span>
            </div>
          </a>

          {/* GitHub Navigation Card */}
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card-item"
            title="Open GitHub Profile in new tab"
          >
            <div className="contact-card-icon-box">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </div>
            <div className="contact-card-content">
              <span className="contact-card-tag">GITHUB PROFILE</span>
              <span className="contact-card-value" style={{ fontSize: '1.02rem' }}>
                github.com/HariSri-27
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>
                Open GitHub in new tab &rarr;
              </span>
            </div>
          </a>

        </div>

        {/* Aligned Social Icon Buttons Row (Same blue background, rounded-square, identical size & spacing) */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, marginTop: 24 }}>
          {/* Email Icon Button */}
          <a
            href={`mailto:${portfolioData.personal.email}`}
            className="contact-social-btn"
            aria-label="Send Email"
            title={`Email Me: ${portfolioData.personal.email}`}
          >
            <Mail size={22} />
          </a>
          {/* Contact / Phone Icon Button */}
          <a
            href={`tel:${portfolioData.personal.phone.replace(/[^0-9]/g, '')}`}
            className="contact-social-btn"
            aria-label="Call Phone"
            title={`Contact / Phone: ${portfolioData.personal.phone}`}
          >
            <Phone size={22} />
          </a>
          {/* LinkedIn Icon Button */}
          <a
            href={portfolioData.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-social-btn"
            aria-label="LinkedIn Profile"
            title="Open LinkedIn Profile in new tab"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
            </svg>
          </a>
          {/* GitHub Icon Button */}
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-social-btn"
            aria-label="GitHub Profile"
            title="Open GitHub Profile in new tab"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
          </a>
        </div>

        {/* Location Indicator */}
        <div style={{ textAlign: 'center', marginTop: 36, color: 'var(--text-secondary)', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <MapPin size={18} style={{ color: 'var(--accent-blue-light)' }} />
          <span>{portfolioData.personal.location}</span>
        </div>

      </div>
    </section>
  );
};
