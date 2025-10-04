// PathFinder – Career Navigator
// Self-contained rules-based recommender with localStorage persistence

(function () {
  const EL = {
    panels: {
      welcome: document.getElementById('panel-welcome'),
      interests: document.getElementById('panel-interests'),
      skills: document.getElementById('panel-skills'),
      workstyle: document.getElementById('panel-workstyle'),
      goals: document.getElementById('panel-goals'),
      results: document.getElementById('panel-results'),
    },
    steps: Array.from(document.querySelectorAll('.step')),
    interestsList: document.getElementById('interestsList'),
    skillsList: document.getElementById('skillsList'),
    goalHours: document.getElementById('goalHours'),
    goalMonths: document.getElementById('goalMonths'),
    goalIndustry: document.getElementById('goalIndustry'),
    goalGeo: document.getElementById('goalGeo'),
    resumeBtn: document.getElementById('resumeBtn'),
    seeResultsBtn: document.getElementById('seeResultsBtn'),
    roleRecommendations: document.getElementById('roleRecommendations'),
    skillGaps: document.getElementById('skillGaps'),
    learningPlan: document.getElementById('learningPlan'),
    saveBtn: document.getElementById('saveBtn'),
    resetBtn: document.getElementById('resetBtn'),
  };

  // --- Data Catalog ---
  const CATALOG = {
    interests: [
      'Web Development', 'Mobile Apps', 'Data Science', 'Machine Learning', 'Generative AI',
      'Cloud/DevOps', 'Cybersecurity', 'UI/UX Design', 'Product Management', 'Game Development',
      'Embedded/IoT', 'AR/VR'
    ],
    skills: [
      'Python', 'JavaScript', 'HTML/CSS', 'React', 'Node.js', 'SQL', 'Data Analysis', 'Machine Learning',
      'Prompt Engineering', 'Cloud (AWS/Azure/GCP)', 'CI/CD', 'Security Basics', 'Design (Figma)',
      'Product Sense', 'Communication'
    ],
    roles: [
      {
        id: 'frontend-dev',
        name: 'Frontend Developer',
        tags: ['Web Development'],
        requires: { 'JavaScript': 3, 'HTML/CSS': 3, 'React': 3 },
        niceToHave: { 'Node.js': 2, 'Design (Figma)': 2 },
        industries: ['Software', 'Product/Design'],
        workstyle: ['individual', 'collaborative']
      },
      {
        id: 'fullstack-dev',
        name: 'Full-Stack Developer',
        tags: ['Web Development'],
        requires: { 'JavaScript': 3, 'HTML/CSS': 3, 'React': 2, 'Node.js': 3, 'SQL': 2 },
        niceToHave: { 'Cloud (AWS/Azure/GCP)': 2, 'CI/CD': 2 },
        industries: ['Software'],
        workstyle: ['collaborative']
      },
      {
        id: 'data-analyst',
        name: 'Data Analyst',
        tags: ['Data Science'],
        requires: { 'Python': 2, 'SQL': 3, 'Data Analysis': 3 },
        niceToHave: { 'Communication': 3 },
        industries: ['Data/AI', 'Software'],
        workstyle: ['individual', 'customer-facing']
      },
      {
        id: 'ml-engineer',
        name: 'ML Engineer',
        tags: ['Machine Learning', 'Generative AI', 'Data Science'],
        requires: { 'Python': 3, 'Machine Learning': 3, 'Data Analysis': 2, 'Cloud (AWS/Azure/GCP)': 2 },
        niceToHave: { 'Prompt Engineering': 2, 'CI/CD': 2 },
        industries: ['Data/AI'],
        workstyle: ['individual', 'collaborative']
      },
      {
        id: 'genai-engineer',
        name: 'Generative AI Engineer',
        tags: ['Generative AI', 'Machine Learning'],
        requires: { 'Python': 3, 'Prompt Engineering': 3, 'Machine Learning': 2 },
        niceToHave: { 'Data Analysis': 2, 'Cloud (AWS/Azure/GCP)': 2 },
        industries: ['Data/AI', 'Software'],
        workstyle: ['individual', 'collaborative']
      },
      {
        id: 'cloud-devops',
        name: 'Cloud / DevOps Engineer',
        tags: ['Cloud/DevOps'],
        requires: { 'Cloud (AWS/Azure/GCP)': 3, 'CI/CD': 3, 'Security Basics': 2 },
        niceToHave: { 'Python': 2, 'Node.js': 2 },
        industries: ['Software'],
        workstyle: ['collaborative']
      },
      {
        id: 'security-analyst',
        name: 'Cybersecurity Analyst',
        tags: ['Cybersecurity'],
        requires: { 'Security Basics': 3, 'Cloud (AWS/Azure/GCP)': 2 },
        niceToHave: { 'Python': 2 },
        industries: ['Cybersecurity', 'Software'],
        workstyle: ['individual', 'collaborative']
      },
      {
        id: 'ui-ux-designer',
        name: 'UI/UX Designer',
        tags: ['UI/UX Design'],
        requires: { 'Design (Figma)': 3, 'Communication': 2 },
        niceToHave: { 'Product Sense': 2, 'HTML/CSS': 2 },
        industries: ['Product/Design'],
        workstyle: ['collaborative', 'customer-facing']
      },
      {
        id: 'product-manager',
        name: 'Product Manager',
        tags: ['Product Management'],
        requires: { 'Product Sense': 3, 'Communication': 3 },
        niceToHave: { 'Data Analysis': 2, 'Design (Figma)': 2 },
        industries: ['Product/Design', 'Software'],
        workstyle: ['collaborative', 'customer-facing']
      },
    ],
    learning: {
      'JavaScript': [
        { title: 'Modern JS Basics (MDN)', estHrs: 6 },
        { title: 'Build a Todo App (Project)', estHrs: 4 }
      ],
      'HTML/CSS': [
        { title: 'Responsive Web Basics', estHrs: 5 },
        { title: 'Flex/Grid Layouts', estHrs: 3 }
      ],
      'React': [
        { title: 'React Fundamentals', estHrs: 6 },
        { title: 'React Project: Dashboard', estHrs: 6 }
      ],
      'Node.js': [
        { title: 'Node + Express Basics', estHrs: 6 },
        { title: 'REST API Project', estHrs: 5 }
      ],
      'SQL': [
        { title: 'SQL Queries 101', estHrs: 4 },
        { title: 'Data Modeling Basics', estHrs: 4 }
      ],
      'Python': [
        { title: 'Python Foundations', estHrs: 6 },
        { title: 'Data Manipulation with pandas', estHrs: 5 }
      ],
      'Data Analysis': [
        { title: 'Exploratory Data Analysis', estHrs: 5 },
        { title: 'Visualization Project', estHrs: 4 }
      ],
      'Machine Learning': [
        { title: 'ML Crash Course', estHrs: 8 },
        { title: 'Train & Evaluate Models', estHrs: 6 }
      ],
      'Prompt Engineering': [
        { title: 'Prompting Principles', estHrs: 3 },
        { title: 'Build a Chat Assistant', estHrs: 5 }
      ],
      'Cloud (AWS/Azure/GCP)': [
        { title: 'Cloud Fundamentals', estHrs: 6 },
        { title: 'Deploy on Cloud (Hands-on)', estHrs: 6 }
      ],
      'CI/CD': [
        { title: 'CI/CD Basics with GitHub Actions', estHrs: 4 },
        { title: 'Pipeline for a Demo App', estHrs: 4 }
      ],
      'Security Basics': [
        { title: 'Security Fundamentals', estHrs: 4 },
        { title: 'OWASP Top 10 Overview', estHrs: 3 }
      ],
      'Design (Figma)': [
        { title: 'Figma Basics', estHrs: 4 },
        { title: 'Prototype a Mobile App', estHrs: 5 }
      ],
      'Product Sense': [
        { title: 'Product Thinking 101', estHrs: 3 },
        { title: 'Write PRD for Feature X', estHrs: 3 }
      ],
      'Communication': [
        { title: 'Clear Tech Writing', estHrs: 3 },
        { title: 'Stakeholder Presentations', estHrs: 3 }
      ],
    }
  };

  // --- State ---
  const STATE_KEY = 'pathfinder_state_v1';
  let state = {
    step: 'welcome',
    interests: new Set(),
    skills: Object.fromEntries(CATALOG.skills.map(s => [s, 0])),
    workstyle: 'individual',
    goals: { hoursPerWeek: 5, months: 6, industry: 'any', geo: 'any' },
    results: { roles: [], gaps: [], plan: [] }
  };

  // --- Helpers ---
  function saveState() {
    const serialized = JSON.stringify({
      ...state,
      interests: Array.from(state.interests)
    });
    localStorage.setItem(STATE_KEY, serialized);
  }
  function loadState() {
    const raw = localStorage.getItem(STATE_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      parsed.interests = new Set(parsed.interests || []);
      return parsed;
    } catch { return null; }
  }
  function clearState() {
    localStorage.removeItem(STATE_KEY);
  }

  function setStep(step) {
    state.step = step;
    Object.entries(EL.panels).forEach(([k, el]) => {
      el.classList.toggle('active', k === step);
    });
    EL.steps.forEach(s => {
      s.classList.toggle('active', s.dataset.step === step);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function createInterestChip(name) {
    const div = document.createElement('label');
    div.className = 'chip';
    div.innerHTML = `<span class="name"></span><input type="checkbox" /><span class="badge">Add</span>`;
    div.querySelector('.name').textContent = name;
    const input = div.querySelector('input');
    function sync() {
      const active = state.interests.has(name);
      div.classList.toggle('active', active);
      div.querySelector('.badge').textContent = active ? 'Selected' : 'Add';
      input.checked = active;
    }
    div.addEventListener('click', (e) => {
      if (state.interests.has(name)) state.interests.delete(name); else state.interests.add(name);
      sync();
    });
    sync();
    return div;
  }

  function createSkillSlider(skill) {
    const wrapper = document.createElement('div');
    wrapper.className = 'skills-item';
    wrapper.innerHTML = `
      <div class="label"></div>
      <input type="range" min="0" max="5" step="1" />
      <div class="value">0</div>
    `;
    wrapper.querySelector('.label').textContent = skill;
    const slider = wrapper.querySelector('input');
    const value = wrapper.querySelector('.value');
    slider.value = state.skills[skill] || 0;
    value.textContent = slider.value;
    slider.addEventListener('input', () => {
      state.skills[skill] = Number(slider.value);
      value.textContent = slider.value;
    });
    return wrapper;
  }

  function getSelectedWorkstyle() {
    const input = document.querySelector('input[name="workstyle"]:checked');
    return input ? input.value : 'individual';
  }

  // --- Recommendation Engine ---
  function scoreRole(role) {
    const interestScore = role.tags.some(t => state.interests.has(t)) ? 1 : 0;
    const workstyleScore = role.workstyle.includes(state.workstyle) ? 1 : 0;
    // Skill fit: average gap against required
    const req = role.requires;
    let total = 0, count = 0;
    Object.entries(req).forEach(([skill, requiredLevel]) => {
      const current = state.skills[skill] || 0;
      const ratio = Math.min(current / requiredLevel, 1); // 0..1
      total += ratio;
      count += 1;
    });
    const skillScore = count ? (total / count) : 0;
    // Industry preference bonus
    const industryBonus = (state.goals.industry === 'any' || role.industries.includes(state.goals.industry)) ? 0.1 : 0;
    return interestScore * 0.4 + workstyleScore * 0.2 + skillScore * 0.3 + industryBonus;
  }

  function computeGaps(role) {
    const gaps = [];
    Object.entries(role.requires).forEach(([skill, reqLevel]) => {
      const current = state.skills[skill] || 0;
      if (current < reqLevel) gaps.push({ skill, need: reqLevel - current, current, reqLevel });
    });
    // sort by largest need
    gaps.sort((a, b) => b.need - a.need);
    return gaps;
  }

  function buildLearningPlan(topGaps) {
    const hoursPerWeek = Number(state.goals.hoursPerWeek || 5);
    const months = Number(state.goals.months || 6);
    const totalHours = Math.max(hoursPerWeek * months * 4, 10); // approx weeks

    const plan = [];
    let used = 0;
    for (const gap of topGaps) {
      const items = CATALOG.learning[gap.skill] || [{ title: `Practice ${gap.skill}`, estHrs: 4 }];
      for (const it of items) {
        if (used + it.estHrs <= totalHours) {
          plan.push({ ...it, skill: gap.skill });
          used += it.estHrs;
        }
      }
      if (used >= totalHours) break;
    }
    return plan;
  }

  function generateResults() {
    state.workstyle = getSelectedWorkstyle();
    state.goals.hoursPerWeek = Number(EL.goalHours.value);
    state.goals.months = Number(EL.goalMonths.value);
    state.goals.industry = EL.goalIndustry.value;
    state.goals.geo = EL.goalGeo.value;

    // Score all roles
    const scored = CATALOG.roles.map(r => ({ role: r, score: scoreRole(r) }));
    scored.sort((a, b) => b.score - a.score);
    const top3 = scored.slice(0, 3);

    // Compute gaps for top role
    const topRole = top3[0]?.role;
    const gaps = topRole ? computeGaps(topRole) : [];
    const topGaps = gaps.slice(0, 5);

    // Build learning plan
    const plan = buildLearningPlan(topGaps);

    state.results = { roles: top3, gaps: topGaps, plan };
    renderResults();
    setStep('results');
  }

  function renderResults() {
    // Roles
    EL.roleRecommendations.innerHTML = '';
    state.results.roles.forEach(({ role, score }) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <div class="card-title">${role.name}</div>
        <div class="card-sub">Match: <span class="score">${Math.round(score * 100)}%</span></div>
      `;
      EL.roleRecommendations.appendChild(card);
    });

    // Gaps
    EL.skillGaps.innerHTML = '';
    if (state.results.gaps.length === 0) {
      EL.skillGaps.innerHTML = '<div class="card">No major gaps! You\'re ready to apply.</div>';
    } else {
      state.results.gaps.forEach(g => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <div class="card-title">${g.skill}</div>
          <div class="card-sub">Current: ${g.current} / Required: ${g.reqLevel}</div>
        `;
        EL.skillGaps.appendChild(card);
      });
    }

    // Plan
    EL.learningPlan.innerHTML = '';
    if (state.results.plan.length === 0) {
      EL.learningPlan.innerHTML = '<li>No learning plan needed. Start applying!</li>';
    } else {
      state.results.plan.forEach(p => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${p.title}</strong> (${p.estHrs}h) – ${p.skill}`;
        EL.learningPlan.appendChild(li);
      });
    }
  }

  // --- Event Handlers ---
  function init() {
    // Populate interests
    CATALOG.interests.forEach(i => {
      EL.interestsList.appendChild(createInterestChip(i));
    });

    // Populate skills
    CATALOG.skills.forEach(s => {
      EL.skillsList.appendChild(createSkillSlider(s));
    });

    // Navigation
    document.querySelectorAll('[data-next]').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.next;
        setStep(next);
      });
    });
    document.querySelectorAll('[data-prev]').forEach(btn => {
      btn.addEventListener('click', () => {
        const prev = btn.dataset.prev;
        setStep(prev);
      });
    });

    // Resume
    EL.resumeBtn.addEventListener('click', () => {
      const loaded = loadState();
      if (loaded) {
        state = loaded;
        // Sync UI
        CATALOG.interests.forEach(i => {
          const chip = Array.from(EL.interestsList.children).find(c => c.querySelector('.name').textContent === i);
          if (chip) {
            const active = state.interests.has(i);
            chip.classList.toggle('active', active);
            chip.querySelector('.badge').textContent = active ? 'Selected' : 'Add';
            chip.querySelector('input').checked = active;
          }
        });
        CATALOG.skills.forEach(s => {
          const item = Array.from(EL.skillsList.children).find(c => c.querySelector('.label').textContent === s);
          if (item) {
            const slider = item.querySelector('input[type="range"]');
            const value = item.querySelector('.value');
            slider.value = state.skills[s] || 0;
            value.textContent = slider.value;
          }
        });
        document.querySelector(`input[name="workstyle"][value="${state.workstyle}"]`).checked = true;
        EL.goalHours.value = state.goals.hoursPerWeek;
        EL.goalMonths.value = state.goals.months;
        EL.goalIndustry.value = state.goals.industry;
        EL.goalGeo.value = state.goals.geo;
        setStep(state.step);
      } else {
        alert('No saved progress found.');
      }
    });

    // See Results
    EL.seeResultsBtn.addEventListener('click', () => {
      generateResults();
    });

    // Save
    EL.saveBtn.addEventListener('click', () => {
      saveState();
      alert('Progress saved!');
    });

    // Reset
    EL.resetBtn.addEventListener('click', () => {
      if (confirm('Start over? This will clear your current session.')) {
        clearState();
        location.reload();
      }
    });

    setStep('welcome');
  }

  init();
})();
