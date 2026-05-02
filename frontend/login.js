// ================= LOGIN PAGE — JanSahayak =================

// ========== TAB SWITCHING ==========
const tabSignIn = document.getElementById('tabSignIn');
const tabSignUp = document.getElementById('tabSignUp');
const tabIndicator = document.getElementById('tabIndicator');
const panelSignIn = document.getElementById('panelSignIn');
const panelSignUp = document.getElementById('panelSignUp');

function switchTab(tab) {
  if (tab === 'signin') {
    tabSignIn.classList.add('active');
    tabSignUp.classList.remove('active');
    tabIndicator.classList.remove('slide-right');
    panelSignIn.classList.add('active');
    panelSignUp.classList.remove('active');
    // Re-trigger animation
    panelSignIn.style.animation = 'none';
    panelSignIn.offsetHeight; // force reflow
    panelSignIn.style.animation = '';
  } else {
    tabSignUp.classList.add('active');
    tabSignIn.classList.remove('active');
    tabIndicator.classList.add('slide-right');
    panelSignUp.classList.add('active');
    panelSignIn.classList.remove('active');
    // Re-trigger animation
    panelSignUp.style.animation = 'none';
    panelSignUp.offsetHeight; // force reflow
    panelSignUp.style.animation = '';
  }
  // Clear all errors when switching tabs
  clearLoginErrors();
  clearSignupErrors();
}

tabSignIn.addEventListener('click', () => switchTab('signin'));
tabSignUp.addEventListener('click', () => switchTab('signup'));


// ========== SIGN IN — DOM Elements ==========
const loginForm = document.getElementById('loginForm');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const toggleLoginPassword = document.getElementById('toggleLoginPassword');
const loginBtn = document.getElementById('loginBtn');
const loginErrorMsg = document.getElementById('loginErrorMsg');
const loginEmailError = document.getElementById('loginEmailError');
const loginPasswordError = document.getElementById('loginPasswordError');


// ========== SIGN UP — DOM Elements ==========
const signupForm = document.getElementById('signupForm');
const signupEmail = document.getElementById('signupEmail');
const signupPassword = document.getElementById('signupPassword');
const signupConfirm = document.getElementById('signupConfirm');
const toggleSignupPassword = document.getElementById('toggleSignupPassword');
const signupBtn = document.getElementById('signupBtn');
const signupErrorMsg = document.getElementById('signupErrorMsg');
const signupSuccessMsg = document.getElementById('signupSuccessMsg');
const signupEmailError = document.getElementById('signupEmailError');
const signupPasswordError = document.getElementById('signupPasswordError');
const signupConfirmError = document.getElementById('signupConfirmError');
const strengthBar = document.getElementById('strengthBar');


// ========== TOGGLE PASSWORD VISIBILITY ==========
function setupPasswordToggle(toggleBtn, passwordInput) {
  toggleBtn.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    const openIcon = toggleBtn.querySelector('.eye-open');
    const closedIcon = toggleBtn.querySelector('.eye-closed');
    openIcon.style.display = isPassword ? 'none' : 'block';
    closedIcon.style.display = isPassword ? 'block' : 'none';
  });
}

setupPasswordToggle(toggleLoginPassword, loginPassword);
setupPasswordToggle(toggleSignupPassword, signupPassword);
setupPasswordToggle(document.getElementById('toggleSignupConfirm'), signupConfirm);


// ========== VALIDATION HELPERS ==========
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function clearLoginErrors() {
  loginEmailError.textContent = '';
  loginPasswordError.textContent = '';
  document.getElementById('loginEmailGroup').classList.remove('has-error');
  document.getElementById('loginPasswordGroup').classList.remove('has-error');
  loginErrorMsg.classList.remove('visible');
  loginErrorMsg.textContent = '';
}

function clearSignupErrors() {
  signupEmailError.textContent = '';
  signupPasswordError.textContent = '';
  signupConfirmError.textContent = '';
  document.getElementById('signupEmailGroup').classList.remove('has-error');
  document.getElementById('signupPasswordGroup').classList.remove('has-error');
  document.getElementById('signupConfirmGroup').classList.remove('has-error');
  signupErrorMsg.classList.remove('visible');
  signupErrorMsg.textContent = '';
  signupSuccessMsg.classList.remove('visible');
  signupSuccessMsg.textContent = '';
}

function showFieldError(errorEl, groupId, message) {
  errorEl.textContent = message;
  document.getElementById(groupId).classList.add('has-error');
}

function showGeneralError(msgEl, message) {
  msgEl.textContent = message;
  msgEl.classList.add('visible');
}

function showSuccess(msgEl, message) {
  msgEl.textContent = message;
  msgEl.classList.add('visible');
}


// ========== PASSWORD STRENGTH ==========
function checkPasswordStrength(password) {
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  strengthBar.className = 'strength-bar';
  if (password.length === 0) {
    strengthBar.className = 'strength-bar';
    return;
  }
  if (score <= 2) {
    strengthBar.classList.add('weak');
  } else if (score <= 3) {
    strengthBar.classList.add('medium');
  } else {
    strengthBar.classList.add('strong');
  }
}

signupPassword.addEventListener('input', () => {
  checkPasswordStrength(signupPassword.value);
  if (signupPasswordError.textContent) {
    signupPasswordError.textContent = '';
    document.getElementById('signupPasswordGroup').classList.remove('has-error');
  }
});


// ========== REAL-TIME VALIDATION — Sign In ==========
loginEmail.addEventListener('blur', () => {
  if (loginEmail.value && !isValidEmail(loginEmail.value)) {
    showFieldError(loginEmailError, 'loginEmailGroup', 'Please enter a valid email address');
  }
});

loginEmail.addEventListener('input', () => {
  if (loginEmailError.textContent) {
    loginEmailError.textContent = '';
    document.getElementById('loginEmailGroup').classList.remove('has-error');
  }
});

loginPassword.addEventListener('input', () => {
  if (loginPasswordError.textContent) {
    loginPasswordError.textContent = '';
    document.getElementById('loginPasswordGroup').classList.remove('has-error');
  }
});


// ========== REAL-TIME VALIDATION — Sign Up ==========
signupEmail.addEventListener('blur', () => {
  if (signupEmail.value && !isValidEmail(signupEmail.value)) {
    showFieldError(signupEmailError, 'signupEmailGroup', 'Please enter a valid email address');
  }
});

signupEmail.addEventListener('input', () => {
  if (signupEmailError.textContent) {
    signupEmailError.textContent = '';
    document.getElementById('signupEmailGroup').classList.remove('has-error');
  }
});

signupConfirm.addEventListener('input', () => {
  if (signupConfirmError.textContent) {
    signupConfirmError.textContent = '';
    document.getElementById('signupConfirmGroup').classList.remove('has-error');
  }
});


// ========== SIGN IN — FORM SUBMISSION ==========
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearLoginErrors();

  const email = loginEmail.value.trim();
  const password = loginPassword.value;

  // Client-side validation
  let hasError = false;

  if (!email) {
    showFieldError(loginEmailError, 'loginEmailGroup', 'Email is required');
    hasError = true;
  } else if (!isValidEmail(email)) {
    showFieldError(loginEmailError, 'loginEmailGroup', 'Please enter a valid email address');
    hasError = true;
  }

  if (!password) {
    showFieldError(loginPasswordError, 'loginPasswordGroup', 'Password is required');
    hasError = true;
  } else if (password.length < 6) {
    showFieldError(loginPasswordError, 'loginPasswordGroup', 'Password must be at least 6 characters');
    hasError = true;
  }

  if (hasError) return;

  // Show loading state
  loginBtn.classList.add('loading');

  try {
    const res = await fetch('/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();

    if (!res.ok) {
      if (res.status === 404) {
        showGeneralError(loginErrorMsg, '❌ ' + data.error);
      } else if (res.status === 401) {
        showFieldError(loginPasswordError, 'loginPasswordGroup', data.error);
      } else {
        showGeneralError(loginErrorMsg, data.error || 'Unable to sign in. Please try again.');
      }
      return;
    }

    // Success — save session
    sessionStorage.setItem('jansahayak_user', JSON.stringify({ email: data.email }));
    if (document.getElementById('rememberMe').checked) {
      localStorage.setItem('jansahayak_remembered', email);
    }
    window.location.href = 'index.html';

  } catch (err) {
    showGeneralError(loginErrorMsg, 'Unable to reach server. Please try again.');
  } finally {
    loginBtn.classList.remove('loading');
  }
});


// ========== SIGN UP — FORM SUBMISSION ==========
signupForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearSignupErrors();

  const email = signupEmail.value.trim();
  const password = signupPassword.value;
  const confirm = signupConfirm.value;
  const agreeTerms = document.getElementById('agreeTerms').checked;

  // Client-side validation
  let hasError = false;

  if (!email) {
    showFieldError(signupEmailError, 'signupEmailGroup', 'Email is required');
    hasError = true;
  } else if (!isValidEmail(email)) {
    showFieldError(signupEmailError, 'signupEmailGroup', 'Please enter a valid email address');
    hasError = true;
  }

  if (!password) {
    showFieldError(signupPasswordError, 'signupPasswordGroup', 'Password is required');
    hasError = true;
  } else if (password.length < 6) {
    showFieldError(signupPasswordError, 'signupPasswordGroup', 'Password must be at least 6 characters');
    hasError = true;
  }

  if (!confirm) {
    showFieldError(signupConfirmError, 'signupConfirmGroup', 'Please confirm your password');
    hasError = true;
  } else if (password !== confirm) {
    showFieldError(signupConfirmError, 'signupConfirmGroup', 'Passwords do not match');
    hasError = true;
  }

  if (!agreeTerms) {
    showGeneralError(signupErrorMsg, 'You must agree to the Terms & Conditions');
    hasError = true;
  }

  if (hasError) return;

  // Show loading state
  signupBtn.classList.add('loading');

  try {
    const res = await fetch('/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();

    if (!res.ok) {
      if (res.status === 409) {
        showFieldError(signupEmailError, 'signupEmailGroup', data.error);
      } else {
        showGeneralError(signupErrorMsg, data.error || 'Unable to create account. Please try again.');
      }
      return;
    }

    // Show success and switch to Sign In tab
    showSuccess(signupSuccessMsg, '🎉 Account created successfully! Please sign in.');
    signupForm.reset();
    strengthBar.className = 'strength-bar';

    // Auto-switch to Sign In tab after a short delay
    setTimeout(() => {
      switchTab('signin');
      loginEmail.value = email; // Pre-fill email for convenience
      loginEmail.focus();
    }, 1800);

  } catch (err) {
    showGeneralError(signupErrorMsg, 'Unable to reach server. Please try again.');
  } finally {
    signupBtn.classList.remove('loading');
  }
});


// ========== SOCIAL LOGIN ==========
document.getElementById('googleLogin').addEventListener('click', async () => {
  clearLoginErrors();
  loginBtn.classList.add('loading');
  document.getElementById('googleLogin').style.opacity = '0.6';
  document.getElementById('googleLogin').style.pointerEvents = 'none';

  // Simulate Google OAuth flow
  await new Promise(resolve => setTimeout(resolve, 1500));

  sessionStorage.setItem('jansahayak_user', JSON.stringify({ email: 'user@gmail.com', provider: 'google' }));
  window.location.href = 'index.html';
});

document.getElementById('githubLogin').addEventListener('click', async () => {
  clearLoginErrors();
  loginBtn.classList.add('loading');
  document.getElementById('githubLogin').style.opacity = '0.6';
  document.getElementById('githubLogin').style.pointerEvents = 'none';

  // Simulate GitHub OAuth flow
  await new Promise(resolve => setTimeout(resolve, 1500));

  sessionStorage.setItem('jansahayak_user', JSON.stringify({ email: 'user@github.com', provider: 'github' }));
  window.location.href = 'index.html';
});


// ========== INPUT FOCUS ANIMATIONS ==========
document.querySelectorAll('.input-wrapper input').forEach(input => {
  input.addEventListener('focus', () => {
    const group = input.closest('.input-group');
    if (group) group.classList.add('focused');
  });
  input.addEventListener('blur', () => {
    const group = input.closest('.input-group');
    if (group) group.classList.remove('focused');
  });
});

// ========== AUTO-FILL REMEMBERED EMAIL ==========
const rememberedEmail = localStorage.getItem('jansahayak_remembered');
if (rememberedEmail) {
  loginEmail.value = rememberedEmail;
  document.getElementById('rememberMe').checked = true;
}

