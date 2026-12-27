(function () {
  const store = window.StudySpotStore;
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  if (!store || !loginForm || !registerForm) return;

  const params = new URLSearchParams(window.location.search);
  const nextRaw = params.get('next');

  const existing = store.getValidSession();
  if (existing) {
    window.location.replace(store.sanitizeNextPath(nextRaw, existing.role));
    return;
  }

  const tabLogin = document.getElementById('tab-login');
  const tabRegister = document.getElementById('tab-register');
  const heading = document.getElementById('auth-heading');
  const emailInput = document.getElementById('login-email');
  const passwordInput = document.getElementById('login-password');
  const togglePassword = document.getElementById('toggle-password');
  const errorBox = document.getElementById('login-error');
  const submitBtn = document.getElementById('login-submit-btn');

  const regName = document.getElementById('reg-name');
  const regEmail = document.getElementById('reg-email');
  const regPassword = document.getElementById('reg-password');
  const regConfirm = document.getElementById('reg-confirm');

  function showError(message) {
    if (!errorBox) return;
    errorBox.textContent = message;
    errorBox.hidden = false;
  }

  function clearError() {
    if (!errorBox) return;
    errorBox.textContent = '';
    errorBox.hidden = true;
  }

  function switchMode(mode) {
    const isReg = mode === 'register';
    tabLogin.classList.toggle('is-active', !isReg);
    tabLogin.setAttribute('aria-selected', String(!isReg));
    tabRegister.classList.toggle('is-active', isReg);
    tabRegister.setAttribute('aria-selected', String(isReg));
    loginForm.hidden = isReg;
    registerForm.hidden = !isReg;
    if (heading) {
      heading.textContent = isReg
        ? 'Đăng ký tài khoản sinh viên'
        : 'Đăng nhập để khám phá StudySpot';
    }
    clearError();
  }

  tabLogin.addEventListener('click', () => switchMode('login'));
  tabRegister.addEventListener('click', () => switchMode('register'));
  document.querySelectorAll('button[data-switch-mode]').forEach(btn => {
    btn.addEventListener('click', () => switchMode(btn.dataset.switchMode));
  });

  if (params.get('mode') === 'register') {
    switchMode('register');
  }

  const reason = params.get('reason');
  if (reason === 'disabled') {
    showError('Phiên làm việc đã kết thúc vì tài khoản Mod bị tạm khóa hoặc đã bị gỡ quyền.');
  } else if (reason === 'auth') {
    showError('Vui lòng đăng nhập (hoặc đăng ký tài khoản mới) để vào StudySpot.');
  }

  if (togglePassword && passwordInput) {
    togglePassword.addEventListener('change', () => {
      passwordInput.type = togglePassword.checked ? 'text' : 'password';
    });
  }

  document.querySelectorAll('button[data-fill-email]').forEach(btn => {
    btn.addEventListener('click', () => {
      switchMode('login');
      emailInput.value = btn.dataset.fillEmail || '';
      passwordInput.value = btn.dataset.fillPass || '';
      clearError();
      submitBtn?.focus();
    });
  });

  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    clearError();
    if (!loginForm.reportValidity()) return;
    try {
      const session = store.authenticate(emailInput.value, passwordInput.value);
      window.location.href = store.sanitizeNextPath(nextRaw, session.role);
    } catch (err) {
      showError(err.message || 'Đăng nhập thất bại. Vui lòng kiểm tra lại.');
      passwordInput.select();
    }
  });

  registerForm.addEventListener('submit', e => {
    e.preventDefault();
    clearError();
    if (!registerForm.reportValidity()) return;
    try {
      const session = store.registerUser({
        name: regName.value,
        email: regEmail.value,
        password: regPassword.value,
        confirmPassword: regConfirm.value,
      });
      window.location.href = store.sanitizeNextPath(nextRaw, session.role);
    } catch (err) {
      showError(err.message || 'Không thể đăng ký tài khoản.');
    }
  });
}());
