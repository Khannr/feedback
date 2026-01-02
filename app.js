// Feedback - Main Application Logic

const App = {
  state: {
    team: 'software-engineering',
    experienceLevel: 'professional',
    stage: '',
    selectedTags: new Set(),
    candidateName: '',
    candidateEmail: '',
    rawNotes: '',
    generatedFeedback: '',
    theme: 'dark'
  },

  elements: {},

  init() {
    this.cacheElements();
    this.bindEvents();
    this.loadSavedState();
    this.loadTheme();
    this.updateStages();
    this.renderTags();
  },

  cacheElements() {
    this.elements = {
      team: document.getElementById('team'),
      experienceLevel: document.getElementById('experienceLevel'),
      stage: document.getElementById('stage'),
      candidateName: document.getElementById('candidateName'),
      candidateEmail: document.getElementById('candidateEmail'),
      rawNotes: document.getElementById('rawNotes'),
      tagsContainer: document.getElementById('tagsContainer'),
      generateBtn: document.getElementById('generateBtn'),
      previewSection: document.getElementById('previewSection'),
      feedbackPreview: document.getElementById('feedbackPreview'),
      copyBtn: document.getElementById('copyBtn'),
      emailBtn: document.getElementById('emailBtn'),
      copySuccess: document.getElementById('copySuccess'),
      apiModal: document.getElementById('apiModal'),
      apiKeyInput: document.getElementById('apiKeyInput'),
      saveApiKey: document.getElementById('saveApiKey'),
      cancelApiKey: document.getElementById('cancelApiKey'),
      clearApiKey: document.getElementById('clearApiKey'),
      errorMessage: document.getElementById('errorMessage'),
      btnText: document.querySelector('.btn-text'),
      btnLoading: document.querySelector('.btn-loading'),
      themeToggle: document.getElementById('themeToggle')
    };
  },

  bindEvents() {
    // Team change
    this.elements.team.addEventListener('change', (e) => {
      this.state.team = e.target.value;
      this.state.selectedTags.clear();
      this.updateStages();
      this.renderTags();
      this.saveState();
    });

    // Experience level change
    this.elements.experienceLevel.addEventListener('change', (e) => {
      this.state.experienceLevel = e.target.value;
      this.saveState();
    });

    // Stage change
    this.elements.stage.addEventListener('change', (e) => {
      this.state.stage = e.target.value;
      this.state.selectedTags.clear();
      this.renderTags();
      this.saveState();
    });

    // Input fields
    this.elements.candidateName.addEventListener('input', (e) => {
      this.state.candidateName = e.target.value;
    });

    this.elements.candidateEmail.addEventListener('input', (e) => {
      this.state.candidateEmail = e.target.value;
    });

    this.elements.rawNotes.addEventListener('input', (e) => {
      this.state.rawNotes = e.target.value;
    });

    // Generate button
    this.elements.generateBtn.addEventListener('click', () => this.handleGenerate());

    // Copy button
    this.elements.copyBtn.addEventListener('click', () => this.handleCopy());

    // Email button
    this.elements.emailBtn.addEventListener('click', () => this.handleEmail());

    // API key modal
    this.elements.saveApiKey.addEventListener('click', () => this.handleSaveApiKey());
    this.elements.cancelApiKey.addEventListener('click', () => this.hideApiModal());
    this.elements.clearApiKey.addEventListener('click', () => {
      AI.clearApiKey();
      this.showMessage('API key cleared');
    });

    // Close modal on backdrop click
    const modalBackdrop = this.elements.apiModal.querySelector('.modal-backdrop');
    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', () => this.hideApiModal());
    }

    // Enter key in API input
    this.elements.apiKeyInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        this.handleSaveApiKey();
      }
    });

    // Theme toggle
    this.elements.themeToggle.addEventListener('click', () => this.toggleTheme());
  },

  updateStages() {
    const team = CONFIG.teams[this.state.team];
    const stages = team.stages;

    this.elements.stage.innerHTML = stages
      .map((s, i) => `<option value="${s}" ${i === 0 ? 'selected' : ''}>${s}</option>`)
      .join('');

    this.state.stage = stages[0];
  },

  renderTags() {
    const tags = getTagsForStage(this.state.team, this.state.stage);

    let html = '';
    for (const [category, categoryTags] of Object.entries(tags)) {
      if (!Array.isArray(categoryTags)) continue;

      html += `
        <div class="tag-category">
          <div class="category-header" data-category="${category}">
            <span>${category}</span>
            <span class="category-toggle">▼</span>
          </div>
          <div class="category-tags" data-category="${category}">
            ${categoryTags.map(tag => `
              <label class="tag-checkbox ${this.state.selectedTags.has(tag.label) ? 'selected' : ''}" data-tag="${tag.label}">
                <input type="checkbox" ${this.state.selectedTags.has(tag.label) ? 'checked' : ''}>
                ${tag.label}
              </label>
            `).join('')}
          </div>
        </div>
      `;
    }

    this.elements.tagsContainer.innerHTML = html;

    // Bind tag click events
    this.elements.tagsContainer.querySelectorAll('.tag-checkbox').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const tag = el.dataset.tag;
        if (this.state.selectedTags.has(tag)) {
          this.state.selectedTags.delete(tag);
          el.classList.remove('selected');
          el.querySelector('input').checked = false;
        } else {
          this.state.selectedTags.add(tag);
          el.classList.add('selected');
          el.querySelector('input').checked = true;
        }
      });
    });

    // Bind category collapse
    this.elements.tagsContainer.querySelectorAll('.category-header').forEach(el => {
      el.addEventListener('click', () => {
        const category = el.dataset.category;
        const tagsDiv = this.elements.tagsContainer.querySelector(`.category-tags[data-category="${category}"]`);
        const toggle = el.querySelector('.category-toggle');

        if (tagsDiv.classList.contains('collapsed')) {
          tagsDiv.classList.remove('collapsed');
          toggle.textContent = '▼';
        } else {
          tagsDiv.classList.add('collapsed');
          toggle.textContent = '▶';
        }
      });
    });
  },

  async handleGenerate() {
    // Check for API key
    if (!AI.hasApiKey()) {
      this.showApiModal();
      return;
    }

    // Validate at least one tag or note
    if (this.state.selectedTags.size === 0 && !this.state.rawNotes.trim()) {
      this.showError('Please select at least one feedback tag or add notes.');
      return;
    }

    this.setLoading(true);
    this.hideError();

    try {
      const feedback = await AI.generateFeedback({
        candidateName: this.state.candidateName,
        team: CONFIG.teams[this.state.team].name,
        experienceLevel: this.state.experienceLevel,
        stage: this.state.stage,
        selectedTags: Array.from(this.state.selectedTags),
        rawNotes: this.state.rawNotes
      });

      this.state.generatedFeedback = feedback;
      this.elements.feedbackPreview.value = feedback;
      this.elements.previewSection.style.display = 'block';

      // Scroll to preview
      this.elements.previewSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (error) {
      this.showError(error.message);
      if (error.message.includes('Invalid API key')) {
        AI.clearApiKey();
      }
    } finally {
      this.setLoading(false);
    }
  },

  handleCopy() {
    const text = this.elements.feedbackPreview.value;
    navigator.clipboard.writeText(text).then(() => {
      this.elements.copySuccess.classList.add('show');
      setTimeout(() => {
        this.elements.copySuccess.classList.remove('show');
      }, 2000);
    }).catch(() => {
      this.showError('Failed to copy to clipboard');
    });
  },

  handleEmail() {
    const to = this.state.candidateEmail || '';
    const subject = encodeURIComponent(`Your Application - ${this.state.stage} Feedback`);
    const body = encodeURIComponent(this.elements.feedbackPreview.value);

    const mailtoLink = `mailto:${to}?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;
  },

  showApiModal() {
    this.elements.apiModal.style.display = 'flex';
    this.elements.apiKeyInput.focus();
  },

  hideApiModal() {
    this.elements.apiModal.style.display = 'none';
    this.elements.apiKeyInput.value = '';
  },

  handleSaveApiKey() {
    const key = this.elements.apiKeyInput.value.trim();
    if (!key) {
      this.showError('Please enter an API key');
      return;
    }
    if (!key.startsWith('nvapi-')) {
      this.showError('Invalid API key format. NVIDIA keys start with "nvapi-"');
      return;
    }

    AI.setApiKey(key);
    this.hideApiModal();
    this.handleGenerate(); // Retry generation
  },

  setLoading(loading) {
    this.elements.generateBtn.disabled = loading;
    if (loading) {
      this.elements.generateBtn.classList.add('loading');
    } else {
      this.elements.generateBtn.classList.remove('loading');
    }
  },

  showError(message) {
    this.elements.errorMessage.textContent = message;
    this.elements.errorMessage.classList.add('show');
  },

  hideError() {
    this.elements.errorMessage.classList.remove('show');
  },

  showMessage(message) {
    // Quick toast-style message using the copy toast element
    this.elements.copySuccess.querySelector('span').textContent = message;
    this.elements.copySuccess.classList.add('show');
    setTimeout(() => {
      this.elements.copySuccess.classList.remove('show');
      this.elements.copySuccess.querySelector('span').textContent = 'Copied to clipboard';
    }, 2000);
  },

  saveState() {
    localStorage.setItem('feedback_state', JSON.stringify({
      team: this.state.team,
      experienceLevel: this.state.experienceLevel,
      stage: this.state.stage
    }));
  },

  loadSavedState() {
    try {
      const saved = localStorage.getItem('feedback_state');
      if (saved) {
        const { team, experienceLevel, stage } = JSON.parse(saved);
        if (team && CONFIG.teams[team]) {
          this.state.team = team;
          this.elements.team.value = team;
        }
        if (experienceLevel) {
          this.state.experienceLevel = experienceLevel;
          this.elements.experienceLevel.value = experienceLevel;
        }
        // Stage will be set after updateStages
      }
    } catch (e) {
      // Ignore parse errors
    }
  },

  loadTheme() {
    const saved = localStorage.getItem('feedback_theme');
    if (saved === 'light' || saved === 'dark') {
      this.state.theme = saved;
    } else {
      // Check system preference
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        this.state.theme = 'light';
      }
    }
    document.documentElement.setAttribute('data-theme', this.state.theme);
  },

  toggleTheme() {
    this.state.theme = this.state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', this.state.theme);
    localStorage.setItem('feedback_theme', this.state.theme);
  }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => App.init());
