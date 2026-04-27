// ================= LOGIN PAGE — JanSahayak =================

// DOM Elements
const loginForm = document.getElementById('loginForm');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const togglePassword = document.getElementById('togglePassword');
const eyeOpen = document.getElementById('eyeOpen');
const eyeClosed = document.getElementById('eyeClosed');
const loginBtn = document.getElementById('loginBtn');
const errorMsg = document.getElementById('errorMsg');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

// ================= TOGGLE PASSWORD VISIBILITY =================
togglePassword.addEventListener('click', () => {
  const isPassword = loginPassword.type === 'password';
  loginPassword.type = isPassword ? 'text' : 'password';
  eyeOpen.style.display = isPassword ? 'none' : 'block';
  eyeClosed.style.display = isPassword ? 'block' : 'none';
});

// ================= VALIDATION HELPERS =================
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function clearErrors() {
  emailError.textContent = '';
  passwordError.textContent = '';
  document.getElementById('emailGroup').classList.remove('has-error');
  document.getElementById('passwordGroup').classList.remove('has-error');
  errorMsg.classList.remove('visible');
  errorMsg.textContent = '';
}

function showFieldError(field, message) {
  if (field === 'email') {
    emailError.textContent = message;
    document.getElementById('emailGroup').classList.add('has-error');
  } else if (field === 'password') {
    passwordError.textContent = message;
    document.getElementById('passwordGroup').classList.add('has-error');
  }
}

function showGeneralError(message) {
  errorMsg.textContent = message;
  errorMsg.classList.add('visible');
}

// ================= REAL-TIME VALIDATION =================
loginEmail.addEventListener('blur', () => {
  if (loginEmail.value && !isValidEmail(loginEmail.value)) {
    showFieldError('email', 'Please enter a valid email address');
  }
});

loginEmail.addEventListener('input', () => {
  if (emailError.textContent) {
    emailError.textContent = '';
    document.getElementById('emailGroup').classList.remove('has-error');
  }
});

loginPassword.addEventListener('input', () => {
  if (passwordError.textContent) {
    passwordError.textContent = '';
    document.getElementById('passwordGroup').classList.remove('has-error');
  }
});

// ================= FORM SUBMISSION =================
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearErrors();

  const email = loginEmail.value.trim();
  const password = loginPassword.value;

  // Client-side validation
  let hasError = false;

  if (!email) {
    showFieldError('email', 'Email is required');
    hasError = true;
  } else if (!isValidEmail(email)) {
    showFieldError('email', 'Please enter a valid email address');
    hasError = true;
  }

  if (!password) {
    showFieldError('password', 'Password is required');
    hasError = true;
  } else if (password.length < 6) {
    showFieldError('password', 'Password must be at least 6 characters');
    hasError = true;
  }

  if (hasError) return;

  // Show loading state
  loginBtn.classList.add('loading');

  try {
    // Simulate API call (replace with actual backend endpoint)
    await new Promise(resolve => setTimeout(resolve, 1500));

    // For demo: accept any valid input and redirect to main app
    // In production, replace this with actual authentication logic:
    //
    // const res = await fetch('http://127.0.0.1:5001/login', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ email, password })
    // });
    //
    // if (!res.ok) {
    //   const data = await res.json();
    //   throw new Error(data.message || 'Login failed');
    // }

    // Store login state
    sessionStorage.setItem('jansahayak_user', JSON.stringify({ email }));

    // Redirect to main application
    window.location.href = 'index.html';

  } catch (err) {
    showGeneralError(err.message || 'Unable to sign in. Please try again.');
  } finally {
    loginBtn.classList.remove('loading');
  }
});

// ================= SOCIAL LOGIN PLACEHOLDERS =================
document.getElementById('googleLogin').addEventListener('click', () => {
  showGeneralError('Google sign-in is not configured yet.');
});

document.getElementById('githubLogin').addEventListener('click', () => {
  showGeneralError('GitHub sign-in is not configured yet.');
});

// ================= KEYBOARD SHORTCUT =================
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && document.activeElement.tagName !== 'BUTTON') {
    loginForm.requestSubmit();
  }
});

// ================= INPUT FOCUS ANIMATIONS =================
document.querySelectorAll('.input-wrapper input').forEach(input => {
  input.addEventListener('focus', () => {
    input.closest('.input-group').classList.add('focused');
  });
  input.addEventListener('blur', () => {
    input.closest('.input-group').classList.remove('focused');
  });
});
