document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initRevealAnimations();
  initContactForm();
  initDashboard();
  initProfile();
  initSettings();
  initLoadingScreen();
});

function initNavigation() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const mobileOverlay = document.getElementById('mobileOverlay');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
      if (mobileOverlay) mobileOverlay.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    if (mobileOverlay) {
      mobileOverlay.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
        if (mobileOverlay) mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }
  });

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
}

function initRevealAnimations() {
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length === 0) return;

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach(el => revealObserver.observe(el));
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    const data = {
      name: form.name.value,
      email: form.email.value,
      subject: form.subject.value,
      message: form.message.value
    };

    try {
      await API.post('/contact', data);
      showToast('Message sent successfully!', 'success');
      form.reset();
    } catch (error) {
      showToast(error.message || 'Failed to send message', 'error');
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });
}

function initDashboard() {
  const dashboardContent = document.getElementById('dashboardContent');
  if (!dashboardContent) return;

  if (!AuthManager.isAuthenticated()) {
    dashboardContent.innerHTML = '<div class="text-center mt-4"><p>Please log in to view your dashboard.</p><a href="/login.html" class="btn btn-primary mt-2">Go to Login</a></div>';
    return;
  }

  loadDashboardData();
}

async function loadDashboardData() {
  try {
    const userData = await API.get('/auth/me');
    const user = userData.data.user;

    document.getElementById('dashUserName').textContent = user.name;
    document.getElementById('dashUserInitial').textContent = user.name.charAt(0).toUpperCase();
    document.getElementById('dashEmail').textContent = user.email;

  } catch (error) {
    console.error('Failed to load dashboard:', error.message);
  }
}

function initProfile() {
  const profileContent = document.getElementById('profileContent');
  if (!profileContent) return;

  if (!AuthManager.isAuthenticated()) {
    profileContent.innerHTML = '<div class="text-center mt-4"><p>Please log in to view your profile.</p><a href="/login.html" class="btn btn-primary mt-2">Go to Login</a></div>';
    return;
  }

  loadProfileData();

  const profileForm = document.getElementById('profileForm');
  if (profileForm) {
    profileForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = profileForm.querySelector('button[type="submit"]');
      submitBtn.textContent = 'Saving...';
      submitBtn.disabled = true;

      try {
        const result = await API.patch('/users/update-me', {
          name: profileForm.name.value,
          email: profileForm.email.value
        });
        AuthManager.setAuth(AuthManager.token, result.data.user);
        showToast('Profile updated successfully!', 'success');
      } catch (error) {
        showToast(error.message, 'error');
      } finally {
        submitBtn.textContent = 'Save Changes';
        submitBtn.disabled = false;
      }
    });
  }
}

async function loadProfileData() {
  try {
    const result = await API.get('/auth/me');
    const user = result.data.user;

    document.getElementById('profileName').textContent = user.name;
    document.getElementById('profileEmail').textContent = user.email;
    document.getElementById('profileInitial').textContent = user.name.charAt(0).toUpperCase();
    document.getElementById('profileJoinDate').textContent = new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    const form = document.getElementById('profileForm');
    if (form) {
      form.name.value = user.name;
      form.email.value = user.email;
    }
  } catch (error) {
    showToast('Failed to load profile', 'error');
  }
}

function initSettings() {
  const settingsContent = document.getElementById('settingsContent');
  if (!settingsContent) return;

  if (!AuthManager.isAuthenticated()) {
    settingsContent.innerHTML = '<div class="text-center mt-4"><p>Please log in to manage settings.</p><a href="/login.html" class="btn btn-primary mt-2">Go to Login</a></div>';
    return;
  }

  loadSettings();
}

async function loadSettings() {
  try {
    const result = await API.get('/settings');
    const settings = result.data.settings;

    document.getElementById('themeSelect').value = settings.theme;
    document.getElementById('emailNotifications').checked = settings.emailNotifications;
    document.getElementById('pushNotifications').checked = settings.pushNotifications;
    document.getElementById('languageSelect').value = settings.language;
    document.getElementById('timezoneSelect').value = settings.timezone;
    document.getElementById('twoFactorAuth').checked = settings.twoFactorAuth;
  } catch (error) {
    console.error('Failed to load settings:', error.message);
  }
}

async function saveSetting(field, value) {
  try {
    await API.patch('/settings', { [field]: value });
  } catch (error) {
    showToast('Failed to save setting', 'error');
  }
}

window.saveSetting = saveSetting;
window.handleRegister = AuthManager.handleRegister.bind(AuthManager);
window.handleLogin = AuthManager.handleLogin.bind(AuthManager);
window.handleLogout = AuthManager.handleLogout.bind(AuthManager);

const ToastManager = {
  container: null,

  init() {
    this.container = document.getElementById('toastContainer');
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.id = 'toastContainer';
      this.container.className = 'toast-container';
      document.body.appendChild(this.container);
    }
  },

  show(message, type = 'info', duration = 4000) {
    if (!this.container) this.init();

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span>${message}</span>`;
    this.container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }
};

function showToast(message, type = 'info') {
  ToastManager.show(message, type);
}

function initLoadingScreen() {
  const loader = document.getElementById('loadingOverlay');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 500);
    });
    setTimeout(() => loader.classList.add('hidden'), 3000);
  }
}

AuthManager.init();
