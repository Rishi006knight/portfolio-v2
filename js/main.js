/**
 * Main Application Orchestrator for Portfolio v2
 */

document.addEventListener('DOMContentLoaded', () => {
  initSystemClock();
  initTypewriter();
  renderProjects('all');
  initProjectFilters();
  renderSkillTree();
  initModalInspector();
  initScrollEffects();

  // Initialize Terminal
  if (typeof MainframeTerminal !== 'undefined') {
    window.terminalInstance = new MainframeTerminal('terminal-window');
  }

  // Mobile Navigation Menu Toggle
  const navToggle = document.getElementById('mobile-nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
  }
});

/* ==========================================================================
   SYSTEM CLOCK & TELEMETRY
   ========================================================================== */
function initSystemClock() {
  const clockEl = document.getElementById('sys-clock');
  function update() {
    if (!clockEl) return;
    const now = new Date();
    const hours = String(now.getUTCHours()).padStart(2, '0');
    const minutes = String(now.getUTCMinutes()).padStart(2, '0');
    const seconds = String(now.getUTCSeconds()).padStart(2, '0');
    clockEl.textContent = `${hours}:${minutes}:${seconds} UTC`;
  }
  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   TYPEWRITER TAGLINE ANIMATION
   ========================================================================== */
function initTypewriter() {
  const phrases = [
    "Full-Stack Developer & Tech Enthusiast",
    "Building AI/ML Integrations & WebGL Engines",
    "Architecting Scalable Microservices & Geospatial Systems",
    "161 Contributions · 14 Production Repositories"
  ];
  
  const textEl = document.getElementById('typewriter-text');
  if (!textEl) return;

  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 65;

  function tick() {
    const currentPhrase = phrases[phraseIdx];
    
    if (isDeleting) {
      textEl.textContent = currentPhrase.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 30;
    } else {
      textEl.textContent = currentPhrase.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 70;
    }

    if (!isDeleting && charIdx === currentPhrase.length) {
      isDeleting = true;
      typingSpeed = 2200; // Pause at end
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      typingSpeed = 400; // Pause before next
    }

    setTimeout(tick, typingSpeed);
  }

  tick();
}

/* ==========================================================================
   PROJECTS RENDERING & FILTERING
   ========================================================================== */
function renderProjects(filterCategory = 'all') {
  const grid = document.getElementById('projects-grid');
  if (!grid || typeof PROJECTS_DATA === 'undefined') return;

  grid.innerHTML = '';

  const filtered = PROJECTS_DATA.filter(p => {
    if (filterCategory === 'all') return true;
    if (filterCategory === 'tier1') return p.tier === 1;
    if (filterCategory === 'tier2') return p.tier === 2;
    if (filterCategory === 'tier3') return p.tier === 3;
    return p.category.includes(filterCategory);
  });

  filtered.forEach(p => {
    const cardWrapper = document.createElement('div');
    cardWrapper.className = 'holo-card-wrapper';
    cardWrapper.setAttribute('data-id', p.id);

    const tierBadgeClass = p.tier === 1 ? 'pixel-badge' : p.tier === 2 ? 'pixel-badge green' : 'pixel-badge amber';

    const techTagsHtml = p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');

    const statsEntries = Object.entries(p.stats || {});
    const statsHtml = statsEntries.length > 0 ? `
      <div class="card-stats-strip">
        ${statsEntries.map(([k, v]) => `
          <div class="card-stat-item">
            <span class="card-stat-label">${k}</span>
            <span class="card-stat-val">${v}</span>
          </div>
        `).join('')}
      </div>
    ` : '';

    const liveBtnHtml = p.liveUrl ? `
      <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-card-launch">
        <span>▶</span> LIVE DEMO
      </a>
    ` : `
      <button class="btn-card-launch" style="opacity: 0.6; cursor: default;" title="Backend Service / CV Model">
        <span>⚙</span> SERVICE REPO
      </button>
    `;

    cardWrapper.innerHTML = `
      <div class="holo-card">
        <div class="holo-specular"></div>
        <div class="card-header">
          <div class="card-title-group">
            <span class="card-icon">${p.icon}</span>
            <div>
              <h3 class="card-title">${p.title}</h3>
              <div class="card-tagline">${p.tagline}</div>
            </div>
          </div>
          <span class="${tierBadgeClass}">${p.tierLabel}</span>
        </div>

        <p class="card-description">${p.description}</p>

        ${statsHtml}

        <div class="card-tech-list">
          ${techTagsHtml}
        </div>

        <div class="card-actions">
          ${liveBtnHtml}
          <button class="btn-card-inspect" data-inspect="${p.id}">
            <span>ℹ</span> DIAGNOSTICS
          </button>
        </div>
      </div>
    `;

    grid.appendChild(cardWrapper);
  });

  // Re-bind Hologram Card tilt physics
  if (window.HologramCardEngine) {
    if (!window.cardEngine) {
      window.cardEngine = new window.HologramCardEngine();
    } else {
      window.cardEngine.bindCards();
    }
  }

  // Bind Diagnostic buttons
  document.querySelectorAll('[data-inspect]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-inspect');
      openModalInspector(id);
    });
  });
}

function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-filter');
      renderProjects(cat);
    });
  });
}

/* ==========================================================================
   SKILL TREE RENDERING & POWER BARS
   ========================================================================== */
function renderSkillTree() {
  const grid = document.getElementById('tech-tree-grid');
  if (!grid || typeof SKILLS_DATA === 'undefined') return;

  grid.innerHTML = '';

  SKILLS_DATA.categories.forEach(cat => {
    const cluster = document.createElement('div');
    cluster.className = 'tree-cluster-card';

    const skillsHtml = cat.skills.map(s => `
      <div class="skill-node-item">
        <div class="skill-node-meta">
          <span class="skill-name">${s.name}</span>
          <span class="skill-status" style="color: ${cat.color}">${s.status}</span>
        </div>
        <div class="skill-desc">${s.description}</div>
        <div class="skill-power-track">
          <div class="skill-power-fill" style="width: ${s.level}%; --bar-color: ${cat.color};"></div>
        </div>
      </div>
    `).join('');

    cluster.innerHTML = `
      <div class="cluster-header">
        <span class="cluster-icon">${cat.icon}</span>
        <h3 class="cluster-title">${cat.title}</h3>
      </div>
      <div class="skill-nodes-list">
        ${skillsHtml}
      </div>
    `;

    grid.appendChild(cluster);
  });
}

/* ==========================================================================
   MODAL INSPECTOR FOR ARCHITECTURAL DEEP-DIVES
   ========================================================================== */
function initModalInspector() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close-btn');

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
      }
    });
  }
}

function openModalInspector(projectId) {
  const project = PROJECTS_DATA.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById('project-modal');
  const modalIcon = document.getElementById('modal-project-icon');
  const modalTitle = document.getElementById('modal-project-title');
  const modalTier = document.getElementById('modal-project-tier');
  const modalBody = document.getElementById('modal-project-body');

  modalIcon.textContent = project.icon;
  modalTitle.textContent = project.title;
  modalTier.textContent = project.tierLabel;
  modalTier.className = project.tier === 1 ? 'pixel-badge' : project.tier === 2 ? 'pixel-badge green' : 'pixel-badge amber';

  const liveLink = project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding: 8px 18px; font-size: 0.82rem;">▶ LAUNCH LIVE APPLICATION</a>` : '';

  modalBody.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 20px;">
      <div>
        <h4 style="font-family: var(--font-mono); color: var(--neon-cyan); font-size: 0.85rem; margin-bottom: 6px;">// SYSTEM TAGLINE</h4>
        <p style="font-size: 1.05rem; color: #fff; font-weight: 600;">${project.tagline}</p>
      </div>

      <div>
        <h4 style="font-family: var(--font-mono); color: var(--neon-cyan); font-size: 0.85rem; margin-bottom: 6px;">// ARCHITECTURAL OVERVIEW</h4>
        <p style="color: var(--text-secondary); line-height: 1.7;">${project.longDescription}</p>
      </div>

      <div>
        <h4 style="font-family: var(--font-mono); color: var(--neon-cyan); font-size: 0.85rem; margin-bottom: 10px;">// COMPONENT STACK</h4>
        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
          ${project.tech.map(t => `<span class="tech-tag" style="border-color: rgba(0, 255, 245, 0.4); color: #fff;">${t}</span>`).join('')}
        </div>
      </div>

      <div style="margin-top: 10px; display: flex; gap: 14px; align-items: center; flex-wrap: wrap;">
        ${liveLink}
        <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="padding: 8px 18px; font-size: 0.82rem;">
          VIEW ON GITHUB
        </a>
      </div>
    </div>
  `;

  modal.classList.add('active');
}

/* ==========================================================================
   SCROLL EFFECTS & NAVIGATION SPY
   ========================================================================== */
function initScrollEffects() {
  const header = document.querySelector('.mainframe-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll Spy
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      const height = section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < top + height) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}
