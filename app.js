/* ═══════════════════════════════════════════
   FolioCraft — Portfolio Builder Logic
   app.js
═══════════════════════════════════════════ */


// ═══════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════

let state = {
  name: '',
  title: '',
  bio: '',
  location: '',
  available: '',
  email: '',
  linkedin: '',
  github: '',
  website: '',
  photo: null,
  skills: [],
  projects: [],
  theme: {
    heroFrom: '#1C1C2E',
    heroTo: '#2D2DE8',
    accent: '#FF6B35',
    bg: '#FFFFFF',
    font: 'DM Serif Display'
  }
};

let skillId = 0;
let projectId = 0;


// ═══════════════════════════════════════════
// THEME DATA
// ═══════════════════════════════════════════

const gradients = [
  { from: '#1C1C2E', to: '#2D2DE8', label: 'Midnight Blue' },
  { from: '#0F2027', to: '#2C5364', label: 'Deep Ocean' },
  { from: '#1A1A1A', to: '#FF6B35', label: 'Carbon Fire' },
  { from: '#4A0E8F', to: '#E91E8C', label: 'Electric Purple' },
  { from: '#134E5E', to: '#71B280', label: 'Teal Forest' },
  { from: '#1D2671', to: '#C33764', label: 'Royal Crimson' },
  { from: '#0D0D0D', to: '#434343', label: 'Monochrome' },
  { from: '#005C97', to: '#363795', label: 'Deep Sea' },
  { from: '#16222A', to: '#3A6186', label: 'Storm' },
  { from: '#1f4037', to: '#99f2c8', label: 'Emerald' },
];

const accents = [
  '#FF6B35', '#2D2DE8', '#E91E8C', '#00B894',
  '#F7B731', '#6C5CE7', '#E17055', '#0984E3',
  '#00CEC9', '#D63031',
];

const fonts = [
  { name: 'DM Serif Display', label: 'DM Serif',    sample: 'Aa — Classic Serif' },
  { name: 'Georgia',          label: 'Georgia',     sample: 'Aa — Editorial Feel' },
  { name: 'Trebuchet MS',     label: 'Trebuchet',   sample: 'Aa — Modern Clean' },
  { name: 'Courier New',      label: 'Courier New', sample: 'Aa — Monospace Tech' },
];


// ═══════════════════════════════════════════
// TAB SWITCHING
// ═══════════════════════════════════════════

function switchTab(tab, btn) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  btn.classList.add('active');
  updateProgress();
}

function updateProgress() {
  const active = document.querySelector('.tab-btn.active');
  const idx = [...document.querySelectorAll('.tab-btn')].indexOf(active) + 1;
  document.getElementById('progress-badge').textContent = `Step ${idx} of 4`;
}


// ═══════════════════════════════════════════
// PHOTO UPLOAD
// ═══════════════════════════════════════════

function handlePhoto(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = ev => {
    state.photo = ev.target.result;
    document.getElementById('photo-img').src = state.photo;
    document.getElementById('photo-img').style.display = 'block';
    document.getElementById('photo-placeholder').style.display = 'none';
    updatePreview();
  };
  reader.readAsDataURL(file);
}


// ═══════════════════════════════════════════
// SKILLS
// ═══════════════════════════════════════════

function addSkill(name = '', level = 3) {
  const id = skillId++;
  state.skills.push({ id, name, level });
  renderSkillsEditor();
  updatePreview();
}

function removeSkill(id) {
  state.skills = state.skills.filter(s => s.id !== id);
  renderSkillsEditor();
  updatePreview();
}

function setSkillLevel(id, level) {
  const sk = state.skills.find(s => s.id === id);
  if (sk) sk.level = level;
  renderSkillsEditor();
  updatePreview();
}

function updateSkillName(id, val) {
  const sk = state.skills.find(s => s.id === id);
  if (sk) sk.name = val;
  updatePreview();
}

function renderSkillsEditor() {
  const list = document.getElementById('skills-list');
  if (!state.skills.length) { list.innerHTML = ''; return; }

  list.innerHTML = state.skills.map(s => `
    <div class="skill-item">
      <input type="text" value="${esc(s.name)}" placeholder="e.g. React"
        oninput="updateSkillName(${s.id}, this.value)"/>
      <div class="skill-level">
        ${[1, 2, 3, 4, 5].map(i => `
          <div class="level-dot ${i <= s.level ? 'active' : ''}"
            onclick="setSkillLevel(${s.id}, ${i})" title="Level ${i}"></div>
        `).join('')}
      </div>
      <button class="rm-btn" onclick="removeSkill(${s.id})">×</button>
    </div>
  `).join('');
}


// ═══════════════════════════════════════════
// PROJECTS
// ═══════════════════════════════════════════

function addProject() {
  const id = projectId++;
  state.projects.push({ id, name: '', desc: '', link: '', tags: '' });
  renderProjectsEditor();
  updatePreview();
}

function removeProject(id) {
  state.projects = state.projects.filter(p => p.id !== id);
  renderProjectsEditor();
  updatePreview();
}

function updateProject(id, field, val) {
  const p = state.projects.find(x => x.id === id);
  if (p) p[field] = val;
  updatePreview();
}

function renderProjectsEditor() {
  const list = document.getElementById('projects-list');
  if (!state.projects.length) { list.innerHTML = ''; return; }

  list.innerHTML = state.projects.map((p, i) => `
    <div class="project-card">
      <div class="project-card-head">
        <span>Project ${i + 1}</span>
        <button class="rm-btn" onclick="removeProject(${p.id})">×</button>
      </div>
      <div class="field">
        <label>Project Name</label>
        <input type="text" value="${esc(p.name)}" placeholder="e.g. E-Commerce App"
          oninput="updateProject(${p.id}, 'name', this.value)"/>
      </div>
      <div class="field">
        <label>Description</label>
        <textarea rows="3" placeholder="What did you build & what technologies did you use?"
          oninput="updateProject(${p.id}, 'desc', this.value)">${esc(p.desc)}</textarea>
      </div>
      <div class="field">
        <label>Live Link</label>
        <input type="text" value="${esc(p.link)}" placeholder="https://..."
          oninput="updateProject(${p.id}, 'link', this.value)"/>
      </div>
      <div class="field">
        <label>Tech Tags (comma separated)</label>
        <input type="text" value="${esc(p.tags)}" placeholder="React, Node.js, Figma"
          oninput="updateProject(${p.id}, 'tags', this.value)"/>
      </div>
    </div>
  `).join('');
}


// ═══════════════════════════════════════════
// THEME
// ═══════════════════════════════════════════

function buildThemeUI() {
  // Gradient swatches
  const gWrap = document.getElementById('gradient-swatches');
  gWrap.innerHTML = gradients.map((g, i) => `
    <div class="color-swatch ${i === 0 ? 'active' : ''}"
      style="background: linear-gradient(135deg, ${g.from}, ${g.to})"
      title="${g.label}"
      onclick="applyGradient('${g.from}', '${g.to}', this)"></div>
  `).join('');

  // Accent swatches
  const aWrap = document.getElementById('accent-swatches');
  aWrap.innerHTML = accents.map((a, i) => `
    <div class="color-swatch ${i === 0 ? 'active' : ''}"
      style="background: ${a}"
      onclick="applyAccent('${a}', this)"></div>
  `).join('');

  // Font options
  const fWrap = document.getElementById('font-options');
  fWrap.innerHTML = fonts.map((f, i) => `
    <div class="font-option ${i === 0 ? 'active' : ''}" onclick="applyFont('${f.name}', this)">
      <div>
        <div class="font-option-name" style="font-family: '${f.name}', serif">${f.label}</div>
        <div class="font-option-sample" style="font-family: '${f.name}', serif">${f.sample}</div>
      </div>
      <div class="font-dot"></div>
    </div>
  `).join('');
}

function applyGradient(from, to, el) {
  state.theme.heroFrom = from;
  state.theme.heroTo = to;
  document.querySelectorAll('#gradient-swatches .color-swatch').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('c-hero-from').value = from;
  document.getElementById('c-hero-to').value = to;
  applyCSSVars();
}

function applyAccent(color, el) {
  state.theme.accent = color;
  document.querySelectorAll('#accent-swatches .color-swatch').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('c-accent').value = color;
  applyCSSVars();
}

function applyFont(font, el) {
  state.theme.font = font;
  document.querySelectorAll('.font-option').forEach(f => f.classList.remove('active'));
  el.classList.add('active');
  applyCSSVars();
}

function applyCustomColor() {
  state.theme.heroFrom = document.getElementById('c-hero-from').value;
  state.theme.heroTo   = document.getElementById('c-hero-to').value;
  state.theme.accent   = document.getElementById('c-accent').value;
  state.theme.bg       = document.getElementById('c-bg').value;
  applyCSSVars();
}

function applyCSSVars() {
  const root = document.documentElement;
  root.style.setProperty('--p-hero-from', state.theme.heroFrom);
  root.style.setProperty('--p-hero-to',   state.theme.heroTo);
  root.style.setProperty('--p-accent',     state.theme.accent);
  root.style.setProperty('--p-bg',         state.theme.bg);
  root.style.setProperty('--p-font',       `'${state.theme.font}', serif`);
}


// ═══════════════════════════════════════════
// LIVE PREVIEW UPDATE
// ═══════════════════════════════════════════

function updatePreview() {
  // Read form values into state
  state.name      = document.getElementById('f-name').value.trim();
  state.title     = document.getElementById('f-title').value.trim();
  state.bio       = document.getElementById('f-bio').value.trim();
  state.location  = document.getElementById('f-location').value.trim();
  state.available = document.getElementById('f-available').value.trim();
  state.email     = document.getElementById('f-email').value.trim();
  state.linkedin  = document.getElementById('f-linkedin').value.trim();
  state.github    = document.getElementById('f-github').value.trim();
  state.website   = document.getElementById('f-website').value.trim();

  // Name & title
  document.getElementById('p-name').textContent  = state.name  || 'Your Name';
  document.getElementById('p-title').textContent = state.title || 'Your Title · Your Tagline';
  document.getElementById('p-footer-name').textContent = state.name || 'Your Name';

  // Browser URL slug
  const slug = state.name
    ? state.name.toLowerCase().replace(/\s+/g, '-') + '.portfolio.dev'
    : 'yourname.portfolio.dev';
  document.getElementById('browser-url').textContent = slug;

  // Bio
  document.getElementById('p-bio').textContent =
    state.bio || 'Your bio will appear here as you type above...';

  // Avatar
  const pImg = document.getElementById('p-avatar-img');
  const pTxt = document.getElementById('p-avatar-text');
  if (state.photo) {
    pImg.src = state.photo;
    pImg.style.display = 'block';
    pTxt.style.display = 'none';
  } else {
    pImg.style.display = 'none';
    pTxt.style.display = 'block';
    pTxt.textContent = state.name ? state.name[0].toUpperCase() : '👤';
  }

  // Contact pills
  const contacts = [];
  if (state.email)     contacts.push(`<a class="p-contact-pill" href="mailto:${state.email}">✉️ ${state.email}</a>`);
  if (state.linkedin)  contacts.push(`<a class="p-contact-pill" href="https://${state.linkedin.replace('https://', '')}" target="_blank">💼 LinkedIn</a>`);
  if (state.github)    contacts.push(`<a class="p-contact-pill" href="https://${state.github.replace('https://', '')}" target="_blank">🐙 GitHub</a>`);
  if (state.website)   contacts.push(`<a class="p-contact-pill" href="https://${state.website.replace('https://', '')}" target="_blank">🌐 Website</a>`);
  if (state.location)  contacts.push(`<span class="p-contact-pill">📍 ${state.location}</span>`);
  if (state.available) contacts.push(`<span class="p-contact-pill" style="background:rgba(255,255,255,.25);border-color:rgba(255,255,255,.35)">✅ ${state.available}</span>`);
  document.getElementById('p-contacts').innerHTML = contacts.join('');

  // Skills
  const skillsWrap = document.getElementById('p-skills');
  const activeSkills = state.skills.filter(s => s.name);
  if (!activeSkills.length) {
    skillsWrap.innerHTML = '<div class="empty-state" style="width:100%">Add skills in the Skills tab →</div>';
  } else {
    skillsWrap.innerHTML = activeSkills.map((s, i) => `
      <div class="p-skill" style="animation-delay: ${i * 0.05}s">
        ${esc(s.name)}
        <div class="p-skill-dots">
          ${[1, 2, 3, 4, 5].map(d => `
            <div class="p-skill-dot ${d <= s.level ? 'filled' : ''}"></div>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  // Projects
  const projWrap = document.getElementById('p-projects');
  const activeProjects = state.projects.filter(p => p.name);
  if (!activeProjects.length) {
    projWrap.innerHTML = '<div class="empty-state">Add projects in the Projects tab →</div>';
  } else {
    projWrap.innerHTML = activeProjects.map((p, i) => `
      <div class="p-project" style="animation-delay: ${i * 0.07}s">
        <div class="p-project-top">
          <div class="p-project-name">${esc(p.name)}</div>
          ${p.link ? `<a class="p-project-link" href="${esc(p.link)}" target="_blank">↗ View</a>` : ''}
        </div>
        ${p.desc ? `<div class="p-project-desc">${esc(p.desc)}</div>` : ''}
        ${p.tags ? `
          <div class="p-project-tags">
            ${p.tags.split(',').map(t => `<span class="p-project-tag">${esc(t.trim())}</span>`).join('')}
          </div>` : ''}
      </div>
    `).join('');
  }
}


// ═══════════════════════════════════════════
// EXPORT
// ═══════════════════════════════════════════

function exportPortfolio() {
  const t = state.theme;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>${esc(state.name) || 'My Portfolio'}</title>
<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet"/>
<style>
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --accent: ${t.accent};
  --bg: ${t.bg};
  --hero-from: ${t.heroFrom};
  --hero-to: ${t.heroTo};
  --font: '${t.font}', serif;
}
body { font-family: 'DM Sans', sans-serif; background: #F0EFE9; display: flex; justify-content: center; padding: 32px 16px; min-height: 100vh; }
.portfolio { width: 100%; max-width: 700px; background: var(--bg); border-radius: 18px; overflow: hidden; box-shadow: 0 8px 48px rgba(0,0,0,.14); }
.p-hero { background: linear-gradient(135deg, var(--hero-from), var(--hero-to)); padding: 52px 40px 44px; text-align: center; position: relative; overflow: hidden; }
.p-hero::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 30% 20%, rgba(255,255,255,.08), transparent 60%); pointer-events: none; }
.p-hero-dots { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background-image: radial-gradient(circle, rgba(255,255,255,.12) 1px, transparent 1px); background-size: 28px 28px; }
.p-avatar { width: 88px; height: 88px; border-radius: 50%; border: 3px solid rgba(255,255,255,.35); margin: 0 auto 18px; overflow: hidden; background: rgba(255,255,255,.15); display: flex; align-items: center; justify-content: center; font-size: 30px; position: relative; z-index: 1; }
.p-avatar img { width: 100%; height: 100%; object-fit: cover; }
.p-name { font-family: var(--font); font-size: 32px; color: white; margin-bottom: 8px; position: relative; z-index: 1; line-height: 1.15; }
.p-title { font-size: 14px; color: rgba(255,255,255,.72); position: relative; z-index: 1; letter-spacing: .3px; }
.p-contacts { display: flex; justify-content: center; gap: 10px; margin-top: 20px; position: relative; z-index: 1; flex-wrap: wrap; }
.p-contact-pill { display: flex; align-items: center; gap: 6px; background: rgba(255,255,255,.15); border: 1px solid rgba(255,255,255,.2); border-radius: 20px; padding: 5px 12px; font-size: 12px; color: rgba(255,255,255,.85); text-decoration: none; }
.p-body { padding: 36px 40px; }
.p-section { margin-bottom: 36px; }
.p-section-label { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.2px; color: var(--accent); margin-bottom: 14px; display: flex; align-items: center; gap: 8px; }
.p-section-label::after { content: ''; flex: 1; height: 1px; background: linear-gradient(90deg, var(--accent) 22%, transparent); }
.p-bio { font-size: 15px; line-height: 1.75; color: #333; opacity: .85; }
.p-skills { display: flex; flex-wrap: wrap; gap: 8px; }
.p-skill { display: flex; align-items: center; gap: 8px; background: var(--accent); color: white; border-radius: 8px; padding: 6px 14px; font-size: 13px; font-weight: 500; }
.p-skill-dots { display: flex; gap: 2px; }
.p-skill-dot { width: 5px; height: 5px; border-radius: 50%; background: rgba(255,255,255,.3); }
.p-skill-dot.filled { background: rgba(255,255,255,.9); }
.p-projects { display: flex; flex-direction: column; gap: 14px; }
.p-project { border: 1px solid #eee; border-radius: 14px; padding: 18px 20px; position: relative; overflow: hidden; }
.p-project::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: var(--accent); }
.p-project-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px; }
.p-project-name { font-size: 16px; font-weight: 600; }
.p-project-link { font-size: 11px; font-weight: 600; color: var(--accent); text-decoration: none; background: #fff1ec; padding: 4px 10px; border-radius: 6px; }
.p-project-desc { font-size: 13px; color: #555; line-height: 1.6; }
.p-project-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
.p-project-tag { background: #F5F5F5; border-radius: 5px; padding: 3px 8px; font-size: 11px; font-weight: 500; color: #666; }
.p-footer { background: #F8F8F8; border-top: 1px solid #eee; padding: 20px 40px; text-align: center; font-size: 12px; color: #999; }
.p-footer span { color: var(--accent); font-weight: 500; }
</style>
</head>
<body>
<div class="portfolio">
  <div class="p-hero">
    <div class="p-hero-dots"></div>
    <div class="p-avatar">
      ${state.photo
        ? `<img src="${state.photo}" alt="${esc(state.name)}"/>`
        : `<span>${state.name ? state.name[0].toUpperCase() : '👤'}</span>`}
    </div>
    <div class="p-name">${esc(state.name) || 'Your Name'}</div>
    <div class="p-title">${esc(state.title) || 'Your Title'}</div>
    <div class="p-contacts">
      ${state.email    ? `<a class="p-contact-pill" href="mailto:${state.email}">✉️ ${esc(state.email)}</a>` : ''}
      ${state.linkedin ? `<a class="p-contact-pill" href="https://${state.linkedin.replace('https://', '')}">💼 LinkedIn</a>` : ''}
      ${state.github   ? `<a class="p-contact-pill" href="https://${state.github.replace('https://', '')}">🐙 GitHub</a>` : ''}
      ${state.website  ? `<a class="p-contact-pill" href="https://${state.website.replace('https://', '')}">🌐 Website</a>` : ''}
      ${state.location  ? `<span class="p-contact-pill">📍 ${esc(state.location)}</span>` : ''}
      ${state.available ? `<span class="p-contact-pill">✅ ${esc(state.available)}</span>` : ''}
    </div>
  </div>
  <div class="p-body">
    ${state.bio ? `
      <div class="p-section">
        <div class="p-section-label">About Me</div>
        <div class="p-bio">${esc(state.bio)}</div>
      </div>` : ''}
    ${state.skills.filter(s => s.name).length ? `
      <div class="p-section">
        <div class="p-section-label">Skills</div>
        <div class="p-skills">
          ${state.skills.filter(s => s.name).map(s => `
            <div class="p-skill">
              ${esc(s.name)}
              <div class="p-skill-dots">
                ${[1, 2, 3, 4, 5].map(d => `<div class="p-skill-dot ${d <= s.level ? 'filled' : ''}"></div>`).join('')}
              </div>
            </div>`).join('')}
        </div>
      </div>` : ''}
    ${state.projects.filter(p => p.name).length ? `
      <div class="p-section">
        <div class="p-section-label">Projects</div>
        <div class="p-projects">
          ${state.projects.filter(p => p.name).map(p => `
            <div class="p-project">
              <div class="p-project-top">
                <div class="p-project-name">${esc(p.name)}</div>
                ${p.link ? `<a class="p-project-link" href="${esc(p.link)}">↗ View</a>` : ''}
              </div>
              ${p.desc ? `<div class="p-project-desc">${esc(p.desc)}</div>` : ''}
              ${p.tags ? `
                <div class="p-project-tags">
                  ${p.tags.split(',').map(tag => `<span class="p-project-tag">${esc(tag.trim())}</span>`).join('')}
                </div>` : ''}
            </div>`).join('')}
        </div>
      </div>` : ''}
  </div>
  <div class="p-footer">
    Built with <span>FolioCraft</span> · <span>${esc(state.name) || 'Portfolio'}</span>
  </div>
</div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${(state.name || 'portfolio').toLowerCase().replace(/\s+/g, '-')}-portfolio.html`;
  a.click();
  showToast('Portfolio exported successfully!');
}


// ═══════════════════════════════════════════
// RESET
// ═══════════════════════════════════════════

function resetAll() {
  if (!confirm('Reset everything and start fresh?')) return;

  state = {
    name: '', title: '', bio: '', location: '', available: '',
    email: '', linkedin: '', github: '', website: '',
    photo: null,
    skills: [],
    projects: [],
    theme: {
      heroFrom: '#1C1C2E',
      heroTo: '#2D2DE8',
      accent: '#FF6B35',
      bg: '#FFFFFF',
      font: 'DM Serif Display'
    }
  };

  skillId = 0;
  projectId = 0;

  ['f-name', 'f-title', 'f-bio', 'f-location', 'f-available',
   'f-email', 'f-linkedin', 'f-github', 'f-website'].forEach(id => {
    document.getElementById(id).value = '';
  });

  document.getElementById('photo-img').style.display = 'none';
  document.getElementById('photo-placeholder').style.display = 'block';

  renderSkillsEditor();
  renderProjectsEditor();
  applyCSSVars();
  updatePreview();
  showToast('Reset done. Fresh start!');
}


// ═══════════════════════════════════════════
// UTILITIES
// ═══════════════════════════════════════════

function esc(s) {
  if (!s) return '';
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2800);
}


// ═══════════════════════════════════════════
// INIT — runs on page load
// ═══════════════════════════════════════════

buildThemeUI();
applyCSSVars();
updatePreview();
