const AuthManager = {
  init() {
    this.token = localStorage.getItem('jas-token');
    this.user = JSON.parse(localStorage.getItem('jas-user') || 'null');
    this.updateUI();
    this.attachFormListeners();
  },

  attachFormListeners() {
    const regForm = document.getElementById('registerForm');
    if (regForm) {
      regForm.addEventListener('submit', this.handleRegister);
    }
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', this.handleLogin);
    }
  },

  setAuth(token, user) {
    this.token = token;
    this.user = user;
    localStorage.setItem('jas-token', token);
    localStorage.setItem('jas-user', JSON.stringify(user));
    this.updateUI();
  },

  clearAuth() {
    this.token = null;
    this.user = null;
    localStorage.removeItem('jas-token');
    localStorage.removeItem('jas-user');
    this.updateUI();
  },

  updateUI() {
    const authLinks = document.querySelectorAll('.nav-auth');
    const guestLinks = document.querySelectorAll('.nav-guest');
    const userAvatar = document.getElementById('userAvatar');
    const userName = document.getElementById('userName');

    if (this.token && this.user) {
      authLinks.forEach(el => el.style.display = '');
      guestLinks.forEach(el => el.style.display = 'none');
      if (userAvatar) {
        const initial = this.user.name ? this.user.name.charAt(0).toUpperCase() : 'U';
        userAvatar.textContent = initial;
      }
      if (userName) {
        userName.textContent = this.user.name || 'User';
      }
    } else {
      authLinks.forEach(el => el.style.display = 'none');
      guestLinks.forEach(el => el.style.display = '');
    }
  },

  isAuthenticated() {
    return !!this.token;
  },

  async handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;

    if (!name || name.length < 2) {
      showToast('Name must be at least 2 characters', 'error');
      return;
    }
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email', 'error');
      return;
    }
    if (!password || password.length < 6) {
      showToast('Password must be at least 6 characters', 'error');
      return;
    }

    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Creating...';
    btn.disabled = true;

    try {
      const result = await API.post('/auth/register', { name, email, password });
      AuthManager.setAuth(result.token, result.data.user);
      showToast('Account created successfully!', 'success');
      setTimeout(() => window.location.href = '/dashboard.html', 1000);
    } catch (error) {
      showToast(error.message || 'Registration failed', 'error');
    } finally {
      btn.textContent = originalText;
      btn.disabled = false;
    }
  },

  async handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!email || !password) {
      showToast('Please fill in all fields', 'error');
      return;
    }

    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Signing in...';
    btn.disabled = true;

    try {
      const result = await API.post('/auth/login', { email, password });
      AuthManager.setAuth(result.token, result.data.user);
      showToast('Welcome back!', 'success');
      setTimeout(() => window.location.href = '/dashboard.html', 1000);
    } catch (error) {
      showToast(error.message || 'Login failed', 'error');
    } finally {
      btn.textContent = originalText;
      btn.disabled = false;
    }
  },

  handleLogout() {
    API.post('/auth/logout');
    AuthManager.clearAuth();
    showToast('Logged out successfully', 'info');
    setTimeout(() => window.location.href = '/', 1000);
  }
};
