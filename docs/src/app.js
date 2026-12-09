/**
 * Faith Nhlamulo Kubayi — Portfolio JavaScript
 * =============================================
 * This file handles everything interactive on the portfolio:
 *
 *  1. Static data — reads portfolio content from src/data.js
 *  2. Rendering — builds HTML from the JSON data and inserts it into the page
 *  3. Navigation — active link highlighting, mobile menu, scroll effects
 *  4. Animations — typing effect, scroll-reveal, staggered card entrances
 *  5. Project filtering — filter buttons that show/hide project cards
 *  6. Project modal — full detail popup when a card is clicked
 *  7. Professional contact links (no contact form or backend required)
 *
 * The portfolio is static and can be published on GitHub Pages.
 */

// ---------------------------------------------------------------------------
// CONFIG
// ---------------------------------------------------------------------------

/** Base URL of the FastAPI backend. Change this if you deploy elsewhere. */
// Static portfolio: no Python/FastAPI server or API credentials required.
async function apiFetch(path) {
  return window.PORTFOLIO_DATA?.[path] ?? null;
}

// ---------------------------------------------------------------------------
// UTILITY HELPERS
// ---------------------------------------------------------------------------

/**
 * Escape special HTML characters to prevent XSS when inserting text into innerHTML.
 *
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Map a category string to a CSS class name used for colour coding.
 * e.g. "AI" → "cat-ai"
 *
 * @param {string} category
 * @returns {string}
 */
function categoryClass(category) {
  if (!category) return "";
  return "cat-" + category.toLowerCase();
}

/**
 * Map a skill category name to a display emoji icon.
 *
 * @param {string} category
 * @returns {string}
 */
function skillIcon(category) {
  const icons = {
    "Languages":           "💻",
    "AI / ML":             "🤖",
    "Cloud & AI Platforms":"☁️",
    "Data & BI":           "📊",
    "Statistics":          "📐",
    "Other Tools":         "🛠️",
  };
  return icons[category] || "⚙️";
}

// ---------------------------------------------------------------------------
// NAVBAR — scroll effects + active link highlighting + mobile menu
// ---------------------------------------------------------------------------

function initNavbar() {
  const navbar    = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const navLinks  = document.querySelectorAll(".nav-link");
  const sections  = document.querySelectorAll(".section");

  // ── Scroll: add .scrolled class after the user scrolls down
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
    highlightActiveLink();
  }, { passive: true });

  // ── Active link: mark the nav link whose section is in the viewport
  function highlightActiveLink() {
    let currentSection = "";

    sections.forEach((section) => {
      // A section is "current" when the top of it has passed the midpoint of the viewport
      if (window.scrollY >= section.offsetTop - window.innerHeight / 2) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      // The nav link href looks like "#skills", so we strip the "#"
      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active");
      }
    });
  }

  // ── Mobile hamburger toggle
  hamburger.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);
    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  // ── Close mobile menu when a link is clicked
  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  // ── Close mobile menu if clicking outside it
  document.addEventListener("click", (e) => {
    if (
      mobileMenu.classList.contains("open") &&
      !mobileMenu.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      mobileMenu.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }
  });

  // Run once on page load so the correct link starts active
  highlightActiveLink();
}

// ---------------------------------------------------------------------------
// TYPING ANIMATION — cycles through phrases in the hero section
// ---------------------------------------------------------------------------

function initTypingAnimation() {
  const el = document.getElementById("typingText");
  if (!el) return;

  const phrases = [
    "AI-powered solutions",
    "intelligent data pipelines",
    "cloud-native architectures",
    "machine learning models",
    "BI reports that drive decisions",
    "smarter systems with AWS",
  ];

  let phraseIndex = 0;
  let charIndex   = 0;
  let isDeleting  = false;

  // How fast to type / delete (milliseconds per character)
  const TYPE_SPEED   = 65;
  const DELETE_SPEED = 35;
  const PAUSE_AFTER  = 1800; // pause at the end of a word before deleting

  function tick() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      // Remove one character
      charIndex--;
      el.textContent = currentPhrase.slice(0, charIndex);
    } else {
      // Add one character
      charIndex++;
      el.textContent = currentPhrase.slice(0, charIndex);
    }

    let delay = isDeleting ? DELETE_SPEED : TYPE_SPEED;

    // Finished typing the full phrase — pause, then start deleting
    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = PAUSE_AFTER;
      isDeleting = true;
    }

    // Finished deleting — move to next phrase
    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 300; // short pause before typing next phrase
    }

    setTimeout(tick, delay);
  }

  // Start after a brief delay so the page has settled
  setTimeout(tick, 800);
}

// ---------------------------------------------------------------------------
// SCROLL-REVEAL ANIMATION — elements fade in as they enter the viewport
// ---------------------------------------------------------------------------

function initScrollReveal() {
  // Add the .reveal class to every major child element in each section
  const targets = document.querySelectorAll(
    ".section-header, .about-text, .about-competencies, " +
    ".skill-card, .timeline-item, .project-card, .cert-card, " +
    ".resume-card, .resume-preview, .contact-info, .contact-form-wrapper, " +
    ".hero-text, .hero-photo-wrapper, .fact-card, .focus-card"
  );

  targets.forEach((el, i) => {
    el.classList.add("reveal");
    // Stagger children within the same parent for a cascade effect
    el.style.transitionDelay = `${(i % 6) * 60}ms`;
  });

  // Use IntersectionObserver — fires when an element enters the viewport
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          // Once visible we stop observing — no need to toggle back
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12, // trigger when 12% of the element is visible
      rootMargin: "0px 0px -50px 0px",
    }
  );

  targets.forEach((el) => observer.observe(el));
}

// ---------------------------------------------------------------------------
// LOAD PROFILE — hero name, headline, about summary
// ---------------------------------------------------------------------------

async function loadProfile() {
  const data = await apiFetch("/api/profile");
  if (!data) return;

  // Hero section
  const heroName     = document.getElementById("heroName");
  const heroHeadline = document.getElementById("heroHeadline");
  if (heroName)     heroName.textContent     = data.name     || "Faith Nhlamulo Kubayi";
  if (heroHeadline) heroHeadline.textContent = data.headline || "";

  // About section
  const aboutSummary = document.getElementById("aboutSummary");
  const aboutOpenTo  = document.getElementById("aboutOpenTo");
  if (aboutSummary) aboutSummary.textContent = data.summary  || "";
  if (aboutOpenTo)  aboutOpenTo.textContent  = data.open_to  || "";

  // Update the page <title> with the real name
  document.title = `${data.name} | Portfolio`;
}

// ---------------------------------------------------------------------------
// LOAD SKILLS — build skill category cards
// ---------------------------------------------------------------------------

async function loadSkills() {
  const grid = document.getElementById("skillsGrid");
  if (!grid) return;

  const data = await apiFetch("/api/skills");

  if (!data || !data.skills || data.skills.length === 0) {
    grid.innerHTML = '<p class="loading-placeholder">Skills could not be loaded. Is the backend running?</p>';
    return;
  }

  // Build one card per skill category
  const html = data.skills.map((category) => {
    // Build pill elements for each skill item in this category
    const pillsHtml = category.items
      .map((item) => `<span class="skill-pill">${escapeHtml(item)}</span>`)
      .join("");

    return `
      <div class="skill-card reveal">
        <div class="skill-card-header">
          <div class="skill-icon" aria-hidden="true">${skillIcon(category.category)}</div>
          <span class="skill-category-name">${escapeHtml(category.category)}</span>
        </div>
        <div class="skill-items">${pillsHtml}</div>
      </div>
    `;
  }).join("");

  grid.innerHTML = html;

  // Re-run scroll reveal so the newly injected cards animate in
  refreshReveal(grid.querySelectorAll(".skill-card"));
}

// ---------------------------------------------------------------------------
// LOAD EXPERIENCE — work timeline + education timeline
// ---------------------------------------------------------------------------

async function loadExperience() {
  const workEl = document.getElementById("workTimeline");
  const eduEl  = document.getElementById("educationTimeline");
  if (!workEl || !eduEl) return;

  const data = await apiFetch("/api/experience");

  if (!data) {
    workEl.innerHTML = '<p class="loading-placeholder">Could not load experience.</p>';
    eduEl.innerHTML  = '<p class="loading-placeholder">Could not load education.</p>';
    return;
  }

  // ── Work experience
  if (data.experience && data.experience.length > 0) {
    workEl.innerHTML = data.experience.map((job) => {
      const highlightsHtml = (job.highlights || [])
        .map((h) => `<li>${escapeHtml(h)}</li>`)
        .join("");

      const tagsHtml = (job.tags || [])
        .map((t) => `<span class="timeline-tag">${escapeHtml(t)}</span>`)
        .join("");

      const currentBadge = job.current
        ? `<span class="current-badge">Current</span>`
        : "";

      return `
        <div class="timeline-item reveal">
          <div class="timeline-card">
            <div class="timeline-header">
              <span class="timeline-role">${escapeHtml(job.role)}</span>
              <span class="timeline-period">${escapeHtml(job.period)}</span>
            </div>
            <div class="timeline-company">
              ${escapeHtml(job.company)} — ${escapeHtml(job.type)}
              ${currentBadge}
            </div>
            <ul class="timeline-highlights">${highlightsHtml}</ul>
            <div class="timeline-tags">${tagsHtml}</div>
          </div>
        </div>
      `;
    }).join("");
  } else {
    workEl.innerHTML = '<p class="loading-placeholder">No experience records found.</p>';
  }

  // ── Education
  if (data.education && data.education.length > 0) {
    eduEl.innerHTML = data.education.map((edu) => `
      <div class="timeline-item reveal">
        <div class="edu-card">
          <p class="edu-qualification">${escapeHtml(edu.qualification)}</p>
          <p class="edu-institution">${escapeHtml(edu.institution)}</p>
          <p class="edu-period">${escapeHtml(edu.period)}</p>
        </div>
      </div>
    `).join("");
  } else {
    eduEl.innerHTML = '<p class="loading-placeholder">No education records found.</p>';
  }

  refreshReveal(document.querySelectorAll(".timeline-item.reveal"));
}

// ---------------------------------------------------------------------------
// LOAD PROJECTS — project cards with filter logic
// ---------------------------------------------------------------------------

/** Store all projects in memory so filtering doesn't need another API call */
let allProjects = [];

async function loadProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  const data = await apiFetch("/api/projects");

  if (!data || !data.projects || data.projects.length === 0) {
    grid.innerHTML = '<p class="loading-placeholder">Projects could not be loaded.</p>';
    return;
  }

  allProjects = data.projects;
  renderProjectCards(allProjects);
  initProjectFilters();
}

/**
 * Renders project cards into the grid.
 * @param {Array} projects  - array of project objects
 */
function renderProjectCards(projects) {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  if (projects.length === 0) {
    grid.innerHTML = '<p class="loading-placeholder">No projects found for this filter.</p>';
    return;
  }

  grid.innerHTML = projects.map((project) => {
    const catClass = categoryClass(project.category);

    const tagsHtml = (project.tags || []).slice(0, 5)
      .map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`)
      .join("");

    const featuredStar = project.featured
      ? `<span class="featured-star" title="Featured project">★ Featured</span>`
      : "";

    const githubUrl = project.links && project.links.github;

    // GitHub icon button — only rendered if a link exists
    const githubBtn = githubUrl
      ? `<a
           href="${escapeHtml(githubUrl)}"
           target="_blank"
           rel="noopener noreferrer"
           class="project-github-btn"
           aria-label="View ${escapeHtml(project.title)} on GitHub"
           title="View on GitHub"
           onclick="event.stopPropagation()"
         >
           <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
             <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
           </svg>
           <span>GitHub</span>
         </a>`
      : `<span class="project-github-btn project-github-btn--disabled" title="Repo coming soon">
           <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
             <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
           </svg>
           <span>Coming soon</span>
         </span>`;

    return `
      <div class="project-card reveal" data-project-id="${escapeHtml(project.id)}" role="button" tabindex="0" aria-label="View details for ${escapeHtml(project.title)}">
        <div class="project-card-top ${catClass}"></div>
        <div class="project-card-body">
          <div class="project-meta">
            <span class="project-category-badge ${catClass}">${escapeHtml(project.category)}</span>
            <span class="project-year">${escapeHtml(project.year || "")}</span>
          </div>
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-summary">${escapeHtml(project.summary)}</p>
          <div class="project-tags">${tagsHtml}</div>
          <div class="project-card-footer">
            <!-- Left: View Details opens the modal -->
            <span class="project-view-btn">
              View Details
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
              </svg>
            </span>
            <!-- Right: GitHub link + featured badge -->
            <div class="project-card-actions">
              ${featuredStar}
              ${githubBtn}
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  // Attach click (and keyboard Enter) listeners to open the modal
  grid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => openProjectModal(card.dataset.projectId));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(card.dataset.projectId);
      }
    });
  });

  refreshReveal(grid.querySelectorAll(".project-card.reveal"));
}

/** Hook up the filter buttons to re-render cards by category */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active state on buttons
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;

      if (filter === "All") {
        renderProjectCards(allProjects);
      } else {
        const filtered = allProjects.filter(
          (p) => p.category.toLowerCase() === filter.toLowerCase()
        );
        renderProjectCards(filtered);
      }
    });
  });
}

// ---------------------------------------------------------------------------
// PROJECT MODAL — show full project details
// ---------------------------------------------------------------------------

function openProjectModal(projectId) {
  const project = allProjects.find((p) => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("projectModal");

  // ── Populate modal fields
  const catClass = categoryClass(project.category);

  // Category badge
  const categoryBadgeEl = document.getElementById("modalCategory");
  categoryBadgeEl.textContent = project.category;
  categoryBadgeEl.className   = `modal-category-badge ${catClass}`;
  // Inline colour based on category
  if (project.category === "AI")    { categoryBadgeEl.style.cssText = "color:#a78bfa;background:rgba(139,92,246,0.12)"; }
  if (project.category === "Data")  { categoryBadgeEl.style.cssText = "color:#22d3ee;background:rgba(6,182,212,0.12)";  }
  if (project.category === "Cloud") { categoryBadgeEl.style.cssText = "color:#fbbf24;background:rgba(245,158,11,0.12)"; }

  document.getElementById("modalTitle").textContent       = project.title       || "";
  document.getElementById("modalSummary").textContent     = project.summary     || "";
  document.getElementById("modalProblem").textContent     = project.problem     || "—";
  document.getElementById("modalSolution").textContent    = project.solution    || "—";
  document.getElementById("modalArchitecture").textContent = project.architecture || "—";
  document.getElementById("modalResults").textContent     = project.results     || "—";
  document.getElementById("modalYear").textContent        = project.year        ? `Year: ${project.year}` : "";

  // Tags
  const tagsEl = document.getElementById("modalTags");
  tagsEl.innerHTML = (project.tags || [])
    .map((t) => `<span class="modal-tag">${escapeHtml(t)}</span>`)
    .join("");

  // Links (GitHub / demo)
  const linksEl = document.getElementById("modalLinks");
  const links   = project.links || {};
  const linkItems = [];

  if (links.github) {
    linkItems.push(`
      <a href="${escapeHtml(links.github)}" target="_blank" rel="noopener noreferrer" class="modal-link-btn modal-link-btn--github">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
        </svg>
        View on GitHub
      </a>`);
  }
  if (links.demo) {
    linkItems.push(`
      <a href="${escapeHtml(links.demo)}" target="_blank" rel="noopener noreferrer" class="modal-link-btn modal-link-btn--demo">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>
        </svg>
        Live Demo
      </a>`);
  }
  if (linkItems.length === 0) {
    linkItems.push(`<span class="modal-no-links">
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
      </svg>
      Repo coming soon
    </span>`);
  }
  linksEl.innerHTML = linkItems.join("");

  // ── Open the modal
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; // prevent background scrolling

  // Move focus to the close button for keyboard accessibility
  document.getElementById("modalClose").focus();
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function initProjectModal() {
  // Close button
  document.getElementById("modalClose").addEventListener("click", closeProjectModal);

  // Click outside the modal card to close
  document.getElementById("projectModal").addEventListener("click", (e) => {
    if (e.target === document.getElementById("projectModal")) {
      closeProjectModal();
    }
  });

  // Escape key to close
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });
}

// ---------------------------------------------------------------------------
// LOAD CERTIFICATIONS — build cert cards with real logos
// ---------------------------------------------------------------------------

async function loadCertifications() {
  const grid = document.getElementById("certsGrid");
  if (!grid) return;

  const data = await apiFetch("/api/certifications");

  if (!data || !data.certifications || data.certifications.length === 0) {
    grid.innerHTML = '<p class="loading-placeholder">Certifications could not be loaded.</p>';
    return;
  }

  grid.innerHTML = data.certifications.map((cert) => {
    const catClass = categoryClass(cert.category);
    const certUrl  = cert.url || "#";
    const isLinked = !!cert.url;
    const linkLabel = cert.linkType === "verification" ? "Verify my certificate" : cert.linkType === "profile" ? "View Microsoft Learn profile" : "View issuer badge details";

    return `
      <div
        class="cert-card reveal ${isLinked ? "cert-card--linked" : ""}"
        style="--cert-color:${escapeHtml(cert.color || "#6366f1")}"
        ${isLinked ? `data-cert-url="${escapeHtml(certUrl)}" role="button" tabindex="0" aria-label="${escapeHtml(linkLabel)}: ${escapeHtml(cert.name)}"` : ""}
      >
        <!-- Top accent bar -->
        <div class="cert-top-bar"></div>

        <div class="cert-card-inner">
          <div class="cert-logo-wrapper">
            ${cert.logo ? `<img src="${escapeHtml(cert.logo)}" alt="${escapeHtml(cert.name)} badge" class="cert-logo" loading="lazy" onerror="this.style.display='none'" />` : `<span class="credential-initials" aria-hidden="true">${escapeHtml(cert.issuer === "Microsoft" ? "MS" : "AI")}</span>`}
          </div>

          <div class="cert-info">
            <div class="cert-header-row">
              <span class="cert-category-badge ${catClass}">${escapeHtml(cert.category)}</span>
              ${isLinked ? `
              <span class="cert-link-hint" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                  <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
                ${escapeHtml(linkLabel)}
              </span>` : ""}
            </div>
            <p class="cert-name">${escapeHtml(cert.name)}</p>
            <p class="cert-issuer">${escapeHtml(cert.issuer)}</p>
            <p class="cert-description">${escapeHtml(cert.description)}</p>
          </div>
        </div>

        ${isLinked ? `
        <div class="cert-footer">
          <span class="cert-view-badge">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 8v4l3 3"/>
            </svg>
            ${escapeHtml(linkLabel)}
          </span>
        </div>` : `<div class="cert-footer"><span class="cert-view-badge">${escapeHtml(cert.linkStatus || "Individual verification link not yet available")}</span></div>`}
      </div>
    `;
  }).join("");

  // Add click and keyboard listeners to linked cert cards
  grid.querySelectorAll(".cert-card--linked").forEach((card) => {
    const url = card.dataset.certUrl;
    card.addEventListener("click", () => window.open(url, "_blank", "noopener,noreferrer"));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        window.open(url, "_blank", "noopener,noreferrer");
      }
    });
  });

  refreshReveal(grid.querySelectorAll(".cert-card.reveal"));
}

// ---------------------------------------------------------------------------
// CONTACT FORM — validation + submission to FastAPI
// ---------------------------------------------------------------------------

function initContactForm() {
  const form       = document.getElementById("contactForm");
  const submitBtn  = document.getElementById("submitBtn");
  const submitText = document.getElementById("submitBtnText");
  const spinner    = document.getElementById("submitSpinner");
  const feedback   = document.getElementById("formFeedback");

  if (!form) return;

  // ── Real-time field validation
  // Each field clears its error message while the user is typing
  ["contactName", "contactEmail", "contactSubject", "contactMessage"].forEach((id) => {
    const input = document.getElementById(id);
    if (input) {
      input.addEventListener("input", () => clearFieldError(input));
    }
  });

  // ── Form submit handler
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Collect values
    const name    = document.getElementById("contactName").value.trim();
    const email   = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    // Client-side validation — check each field
    let isValid = true;

    if (!name) {
      showFieldError("contactName", "nameError", "Please enter your name.");
      isValid = false;
    }
    if (!email) {
      showFieldError("contactEmail", "emailError", "Please enter your email address.");
      isValid = false;
    } else if (!isValidEmail(email)) {
      showFieldError("contactEmail", "emailError", "Please enter a valid email address.");
      isValid = false;
    }
    if (!subject) {
      showFieldError("contactSubject", "subjectError", "Please enter a subject.");
      isValid = false;
    }
    if (!message) {
      showFieldError("contactMessage", "messageError", "Please write a message.");
      isValid = false;
    }

    if (!isValid) return; // stop here if validation failed

    // ── Show loading state
    setSubmitLoading(true, submitBtn, submitText, spinner);
    feedback.classList.add("hidden");
    feedback.className = "form-feedback hidden";

    try {
      const response = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const result = await response.json();

      if (response.ok && result.status === "success") {
        // ── Success
        showFormFeedback(
          feedback,
          "success",
          "✓ " + (result.message || "Your message has been sent!")
        );
        form.reset();
      } else {
        // ── API returned an error (e.g. validation failure on backend)
        const errorMsg = result.detail || result.message || "Something went wrong. Please try again.";
        showFormFeedback(feedback, "error-msg", "✗ " + errorMsg);
      }
    } catch (err) {
      // Network / backend not running
      showFormFeedback(
        feedback,
        "error-msg",
        "✗ Could not reach the server. Make sure the backend is running on port 8000."
      );
    } finally {
      setSubmitLoading(false, submitBtn, submitText, spinner);
    }
  });
}

/** Validate email format with a simple regex */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Show a validation error for a form field */
function showFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (input) input.classList.add("error");
  if (error) error.textContent = message;
}

/** Clear a field's error state */
function clearFieldError(input) {
  input.classList.remove("error");
  // Find the sibling error span (it always follows the input)
  const nextEl = input.nextElementSibling;
  if (nextEl && nextEl.classList.contains("form-error")) {
    nextEl.textContent = "";
  }
}

/** Toggle the submit button into/out of loading state */
function setSubmitLoading(loading, btn, textEl, spinnerEl) {
  btn.disabled = loading;
  if (loading) {
    textEl.textContent = "Sending...";
    spinnerEl.classList.remove("hidden");
  } else {
    textEl.textContent = "Send Message";
    spinnerEl.classList.add("hidden");
  }
}

/** Show the feedback banner below the form */
function showFormFeedback(el, type, message) {
  el.textContent = message;
  el.className   = `form-feedback ${type}`;
  el.classList.remove("hidden");
  // Scroll it into view smoothly
  el.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// ---------------------------------------------------------------------------
// SCROLL REVEAL — helper to (re-)observe newly injected elements
// ---------------------------------------------------------------------------

/**
 * After JS injects new cards into the DOM we need to observe them
 * for scroll-reveal. This function adds the .reveal class and observes them.
 *
 * @param {NodeList|Element[]} elements
 */
function refreshReveal(elements) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(i % 8) * 70}ms`;
    observer.observe(el);
  });
}

// ---------------------------------------------------------------------------
// SMOOTH SCROLL — prevent the fixed navbar from covering section headings
// ---------------------------------------------------------------------------

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href").slice(1);
      const target   = document.getElementById(targetId);
      if (!target) return;

      e.preventDefault();

      // Offset by navbar height so the section title isn't hidden behind it
      const navHeight = document.getElementById("navbar").offsetHeight;
      const top       = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({ top, behavior: "smooth" });
    });
  });
}

// ---------------------------------------------------------------------------
// FOOTER — set current year dynamically
// ---------------------------------------------------------------------------

function initFooterYear() {
  // Already hardcoded 2026 in HTML, but future-proof it
  const yearEls = document.querySelectorAll(".footer-copy");
  yearEls.forEach((el) => {
    el.innerHTML = el.innerHTML.replace("2026", new Date().getFullYear());
  });
}

// ---------------------------------------------------------------------------
// INIT — run everything when the DOM is ready
// ---------------------------------------------------------------------------

document.addEventListener("DOMContentLoaded", async () => {

  // 1. UI / interaction setup (synchronous — instant)
  initNavbar();
  initTypingAnimation();
  initSmoothScroll();
  initProjectModal();
  initContactForm();
  initFooterYear();

  // 2. Load all portfolio data from the API (asynchronous — parallel calls)
  //    Using Promise.all so all four requests fire at the same time
  await Promise.all([
    loadProfile(),
    loadSkills(),
    loadExperience(),
    loadProjects(),
    loadCertifications(),
  ]);

  // 3. Scroll reveal — run after data has loaded so new DOM nodes are picked up
  initScrollReveal();

  // Trigger it once immediately in case elements are already in view on load
  document.querySelectorAll(".reveal").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) {
      el.classList.add("visible");
    }
  });
});