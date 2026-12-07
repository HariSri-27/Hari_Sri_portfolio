import React from 'react';
import { ArrowUp } from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          HARI SRI<span className="dot" style={{ color: '#3b82f6' }}>.</span>
        </div>
        <p className="footer-text">
          © 2026 S. Hari Sri. Computer Science Engineering • Achariya College of Engineering Technology.
        </p>
        <button
          className="footer-back-top"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp size={18} />
        </button>
      </div>
    </footer>
  );
};
