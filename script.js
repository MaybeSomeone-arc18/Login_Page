//
// Interaction and validation logic for the login form with early email validation.
//
(function () {
  // DOM references
  const form = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const showPasswordCheckbox = document.getElementById('showPassword');
  const loginButton = document.getElementById('loginButton');
  const formMessage = document.getElementById('formMessage');

  // State
  const maxAttempts = 3;
  let attempts = 0;
  let isSubmitting = false;

  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

  // Helper: set error
  function setFieldError(inputEl, errorEl, message) {
    inputEl.classList.add('input--invalid');
    errorEl.textContent = message;
  }

  // Helper: clear error
  function clearFieldError(inputEl, errorEl) {
    inputEl.classList.remove('input--invalid');
    errorEl.textContent = '';
  }

  // Validate email
  function validateEmail() {
    const value = emailInput.value.trim();
    if (value.length === 0) {
      setFieldError(emailInput, emailError, 'Please enter your email.');
      return false;
    }
    if (!emailRegex.test(value)) {
      setFieldError(emailInput, emailError, 'Please enter a valid email like name@example.com.');
      return false;
    }
    clearFieldError(emailInput, emailError);
    return true;
  }

  // Validate password
  function validatePassword() {
    const value = passwordInput.value;
    if (value.length === 0) {
      setFieldError(passwordInput, passwordError, 'Please enter your password.');
      return false;
    }
    if (value.length < 8) {
      setFieldError(passwordInput, passwordError, 'Password must be at least 8 characters long.');
      return false;
    }
    clearFieldError(passwordInput, passwordError);
    return true;
  }

  // Attempt limits
  function enforceAttemptLimits() {
    if (attempts >= maxAttempts) {
      loginButton.disabled = true;
      emailInput.disabled = true;
      passwordInput.disabled = true;
      showPasswordCheckbox.disabled = true;
      formMessage.textContent = 'Too many attempts. Please try again later.';
      formMessage.classList.remove('form-message--success');
      formMessage.classList.add('form-message--warning');
      return true;
    }
    return false;
  }

  // Toggle password visibility
  function togglePasswordVisibility() {
    passwordInput.type = showPasswordCheckbox.checked ? 'text' : 'password';
  }

  // Events
  showPasswordCheckbox.addEventListener('change', togglePasswordVisibility);

  // Real-time clearing of error
  emailInput.addEventListener('input', function () {
    if (emailError.textContent) validateEmail();
  });
  passwordInput.addEventListener('input', function () {
    if (passwordError.textContent) validatePassword();
  });

  // NEW: Validate email as soon as you leave the field
  emailInput.addEventListener('blur', validateEmail);

  // Submit
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (isSubmitting || attempts >= maxAttempts) {
      return;
    }

    isSubmitting = true;
    loginButton.disabled = true;

    const emailIsValid = validateEmail();
    const passwordIsValid = validatePassword();

    if (!emailIsValid || !passwordIsValid) {
      attempts += 1;
      const remaining = Math.max(0, maxAttempts - attempts);
      if (remaining > 0) {
        formMessage.textContent = `Please fix the errors above. Attempts remaining: ${remaining}.`;
        formMessage.classList.remove('form-message--success');
        formMessage.classList.add('form-message--warning');
      }
      isSubmitting = false;
      if (!enforceAttemptLimits()) {
        loginButton.disabled = false;
      }
      return;
    }

    formMessage.textContent = 'Success! Signing you in…';
    formMessage.classList.remove('form-message--warning');
    formMessage.classList.add('form-message--success');

    setTimeout(function () {
      window.location.href = 'success.html';
    }, 600);
  });
})();
