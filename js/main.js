// ===================================================================
// S. HARI SRI - PREMIUM PORTFOLIO INTERACTIVITY & SCRIPTS
// ===================================================================

document.addEventListener('DOMContentLoaded', () => {
  // Lucide icons initialization
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // --- Scroll Progress Bar & Navbar Scroll Effect ---
  const progressBar = document.getElementById('scrollProgressBar');
  const navbar = document.getElementById('navbar');
  const backToTopBtn = document.getElementById('backToTopBtn');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    
    if (progressBar) {
      progressBar.style.width = `${scrollPercent}%`;
    }

    if (navbar) {
      if (scrollTop > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    if (backToTopBtn) {
      if (scrollTop > 400) {
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.pointerEvents = 'auto';
      } else {
        backToTopBtn.style.opacity = '0';
        backToTopBtn.style.pointerEvents = 'none';
      }
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- Mobile Menu Toggle ---
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  const navLinksItems = document.querySelectorAll('.nav-link');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        if (navLinks.classList.contains('open')) {
          icon.setAttribute('data-lucide', 'x');
        } else {
          icon.setAttribute('data-lucide', 'menu');
        }
        if (window.lucide) window.lucide.createIcons();
      }
    });

    navLinksItems.forEach(item => {
      item.addEventListener('click', () => {
        navLinks.classList.remove('open');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          icon.setAttribute('data-lucide', 'menu');
          if (window.lucide) window.lucide.createIcons();
        }
      });
    });
  }

  // --- Typing Animation in Hero Section ---
  const typingElement = document.getElementById('heroTypingText');
  if (typingElement && typeof portfolioData !== 'undefined') {
    const roles = portfolioData.personal.roles;
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 100;

    function typeEffect() {
      const currentRole = roles[roleIndex];
      if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingDelay = 40;
      } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingDelay = 90;
      }

      if (!isDeleting && charIndex === currentRole.length) {
        typingDelay = 2200; // Pause when role is completed
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingDelay = 400;
      }

      setTimeout(typeEffect, typingDelay);
    }

    setTimeout(typeEffect, 600);
  }

  // --- Active Link Highlighting (Intersection Observer) ---
  const sections = document.querySelectorAll('section[id]');
  const navObserverOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinksItems.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, navObserverOptions);

  sections.forEach(section => navObserver.observe(section));

  // --- Render Projects (Without Code link, strictly resume content) ---
  const projectsGrid = document.getElementById('projectsGrid');
  const projectFilters = document.querySelectorAll('.filter-btn');
  const modalOverlay = document.getElementById('projectModalOverlay');
  const modalContainer = document.getElementById('modalContent');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  function renderProjects(category = 'all') {
    if (!projectsGrid || typeof portfolioData === 'undefined') return;

    projectsGrid.innerHTML = '';
    const filteredProjects = category === 'all' 
      ? portfolioData.projects 
      : portfolioData.projects.filter(p => p.category.toLowerCase().includes(category.toLowerCase()) || p.tag.toLowerCase().includes(category.toLowerCase()));

    filteredProjects.forEach(project => {
      const card = document.createElement('div');
      card.className = 'project-card';
      card.setAttribute('data-id', project.id);

      const techBadges = project.technologies.slice(0, 5).map(t => `<span class="tech-tag">${t}</span>`).join('');

      card.innerHTML = `
        <div>
          <div class="project-card-header">
            <span class="project-badge">${project.badge}</span>
            <span class="project-status">
              <span style="width:7px;height:7px;border-radius:50%;background:#38bdf8;box-shadow:0 0 8px #38bdf8;display:inline-block;"></span>
              ${project.status}
            </span>
          </div>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-summary">${project.summary}</p>
          <div class="project-tech-stack">
            ${techBadges}
            ${project.technologies.length > 5 ? `<span class="tech-tag">+${project.technologies.length - 5} more</span>` : ''}
          </div>
        </div>
        <div class="project-card-actions">
          <button class="project-view-btn" data-project-id="${project.id}" style="width:100%;justify-content:center;padding:10px 16px;background:rgba(37,99,235,0.15);border:1px solid rgba(59,130,246,0.35);border-radius:9999px;">
            View Project Details <i data-lucide="arrow-right" style="width:16px;height:16px;"></i>
          </button>
        </div>
      `;

      projectsGrid.appendChild(card);
    });

    if (window.lucide) window.lucide.createIcons();

    // Attach click handlers to View Details buttons
    document.querySelectorAll('.project-view-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const pId = e.currentTarget.getAttribute('data-project-id');
        openProjectModal(pId);
      });
    });
  }

  // Filter project cards
  projectFilters.forEach(btn => {
    btn.addEventListener('click', () => {
      projectFilters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      renderProjects(filter);
    });
  });

  // Modal Functionality
  function openProjectModal(projectId) {
    if (!modalOverlay || !modalContainer || typeof portfolioData === 'undefined') return;
    const project = portfolioData.projects.find(p => p.id === projectId);
    if (!project) return;

    modalContainer.innerHTML = `
      <span class="modal-badge">${project.badge || project.tag}</span>
      <h2 class="modal-title">${project.title}</h2>
      
      <div class="modal-section-title">
        <i data-lucide="file-text" style="width:18px;height:18px;"></i> Project Description
      </div>
      <p class="modal-body-text">${project.summary}</p>

      <div class="modal-section-title">
        <i data-lucide="check-circle" style="width:18px;height:18px;"></i> Key Highlights (From Resume)
      </div>
      <ul class="modal-features-list">
        ${project.features.map(f => `
          <li>
            <i data-lucide="check-circle-2" style="width:16px;height:16px;"></i>
            <span>${f}</span>
          </li>
        `).join('')}
      </ul>

      <div class="modal-section-title">
        <i data-lucide="cpu" style="width:18px;height:18px;"></i> Technologies Used
      </div>
      <div class="project-tech-stack" style="margin-bottom:24px;">
        ${project.technologies.map(t => `<span class="tech-tag" style="background:rgba(37,99,235,0.18);border-color:rgba(59,130,246,0.35);color:#fff;">${t}</span>`).join('')}
      </div>

      <div style="display:flex;gap:14px;flex-wrap:wrap;padding-top:20px;border-top:1px solid rgba(255,255,255,0.08);">
        <button class="btn btn-primary" id="modalInnerCloseBtn" style="padding:10px 24px;font-size:0.9rem;">
          Close Overview
        </button>
      </div>
    `;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    if (window.lucide) window.lucide.createIcons();

    const innerCloseBtn = document.getElementById('modalInnerCloseBtn');
    if (innerCloseBtn) {
      innerCloseBtn.addEventListener('click', closeProjectModal);
    }
  }

  function closeProjectModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
      closeProjectModal();
    }
  });

  // Initial projects render
  renderProjects('all');

  // --- Render Skills Section Dynamically ---
  const skillsContainer = document.getElementById('skillsCategoriesGrid');
  if (skillsContainer && typeof portfolioData !== 'undefined') {
    skillsContainer.innerHTML = '';
    portfolioData.skillCategories.forEach(cat => {
      const card = document.createElement('div');
      card.className = 'skill-category-card';
      
      const skillPills = cat.skills.map(s => `
        <div class="skill-pill">
          <i data-lucide="${s.icon || 'code'}" style="width:16px;height:16px;"></i>
          <span>${s.name}</span>
          <span class="skill-level-tag">${s.level}</span>
        </div>
      `).join('');

      card.innerHTML = `
        <div class="skill-category-header">
          <div class="skill-cat-icon">
            <i data-lucide="${cat.icon || 'layers'}" style="width:22px;height:22px;"></i>
          </div>
          <h3 class="skill-cat-title">${cat.category}</h3>
        </div>
        <div class="skill-items-list">
          ${skillPills}
        </div>
      `;

      skillsContainer.appendChild(card);
    });

    if (window.lucide) window.lucide.createIcons();
  }

  // --- Render Experience / Internships ---
  const experienceGrid = document.getElementById('experienceGrid');
  if (experienceGrid && typeof portfolioData !== 'undefined') {
    experienceGrid.innerHTML = '';
    portfolioData.internships.forEach(item => {
      const card = document.createElement('div');
      card.className = 'experience-card';

      const bullets = item.responsibilities.map(r => `
        <li>
          <i data-lucide="check" style="width:16px;height:16px;"></i>
          <span>${r}</span>
        </li>
      `).join('');

      const skillPills = item.skills.map(s => `<span class="tech-tag">${s}</span>`).join('');

      card.innerHTML = `
        <div>
          <div class="exp-header">
            <h3 class="exp-role">${item.role}</h3>
            <div class="exp-company">
              <i data-lucide="building-2" style="width:16px;height:16px;"></i>
              ${item.company}
            </div>
            <div class="exp-meta">
              <span><i data-lucide="calendar" style="width:14px;height:14px;"></i> ${item.duration}</span>
              <span><i data-lucide="map-pin" style="width:14px;height:14px;"></i> ${item.location}</span>
            </div>
          </div>
          <ul class="exp-bullets">
            ${bullets}
          </ul>
        </div>
        <div class="exp-skills-tags">
          ${skillPills}
        </div>
      `;

      experienceGrid.appendChild(card);
    });

    if (window.lucide) window.lucide.createIcons();
  }

  // --- Render Certifications ---
  const certsGrid = document.getElementById('certsGrid');
  if (certsGrid && typeof portfolioData !== 'undefined') {
    certsGrid.innerHTML = '';
    portfolioData.certifications.forEach(cert => {
      const card = document.createElement('div');
      card.className = 'cert-card';

      card.innerHTML = `
        <div>
          <div class="cert-header">
            <div class="cert-icon-box">
              <i data-lucide="${cert.icon || 'award'}" style="width:22px;height:22px;"></i>
            </div>
            <div>
              <h3 class="cert-title">${cert.title}</h3>
              <div class="cert-issuer">${cert.issuer} ${cert.year ? `(${cert.year})` : ''}</div>
            </div>
          </div>
          <p class="cert-desc">${cert.description}</p>
        </div>
        <div class="cert-footer">
          <span style="font-size:0.78rem;text-transform:uppercase;letter-spacing:0.04em;">${cert.category}</span>
          <span class="cert-verified-badge">
            <i data-lucide="badge-check" style="width:15px;height:15px;"></i> Verified
          </span>
        </div>
      `;

      certsGrid.appendChild(card);
    });

    if (window.lucide) window.lucide.createIcons();
  }

  // --- Toast Notification Helper ---
  const toastContainer = document.getElementById('toastContainer');
  function showToast(message, iconName = 'check-circle') {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <i data-lucide="${iconName}" class="toast-icon"></i>
      <span>${message}</span>
    `;
    toastContainer.appendChild(toast);
    if (window.lucide) window.lucide.createIcons();

    setTimeout(() => toast.classList.add('show'), 20);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }

  // Contact form submission handler (if present)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('contactName');
      const emailInput = document.getElementById('contactEmail');
      const messageInput = document.getElementById('contactMessage');

      if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
        showToast('Please fill in all required fields.', 'alert-circle');
        return;
      }

      showToast('Preparing email to S. Hari Sri...', 'check-circle');
      const mailtoLink = `mailto:${portfolioData.personal.email}?subject=Portfolio Inquiry from ${encodeURIComponent(nameInput.value)}&body=${encodeURIComponent(messageInput.value)}`;
      window.location.href = mailtoLink;
      contactForm.reset();
    });
  }
});
