const ThemeManager = {
  init() {
    this.themeToggle = document.getElementById('themeToggle');
    this.savedTheme = localStorage.getItem('jas-theme') || 'dark';
    this.applyTheme(this.savedTheme);
    if (this.themeToggle) {
      this.themeToggle.addEventListener('click', () => this.toggle());
    }
    this.watchSystem();
  },

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('jas-theme', theme);
    if (this.themeToggle) {
      this.themeToggle.textContent = theme === 'dark' ? '\u2600\uFE0F' : '\uD83C\uDF19';
    }
  },

  toggle() {
    const current = document.documentElement.getAttribute('data-theme');
    this.applyTheme(current === 'dark' ? 'light' : 'dark');
  },

  watchSystem() {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('jas-theme')) {
        this.applyTheme(e.matches ? 'dark' : 'light');
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => ThemeManager.init());
