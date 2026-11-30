
document.addEventListener('DOMContentLoaded', function () {

  const Auth = window.PantaiKitaAuth;
  const HALAMAN_TUJUAN = 'index.html';

  if (Auth.isLoggedIn()) {
    window.location.replace(HALAMAN_TUJUAN);
    return;
  }

  const form = document.getElementById('loginForm');
  const email = document.getElementById('email');
  const password = document.getElementById('password');

  const toggle = document.getElementById('togglePassword');

  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');

  toggle.addEventListener('click', function () {
    const show = password.type === 'password';

    password.type = show ? 'text' : 'password';

    toggle.setAttribute('aria-pressed', String(show));

    toggle.setAttribute(
      'aria-label',
      show ? 'Sembunyikan password' : 'Tampilkan password'
    );
  });

  function setError(input, element, message) {
    element.textContent = message;
    input.classList.toggle('invalid', Boolean(message));
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateEmail() {
    const value = email.value.trim();

    if (!value) {
      setError(email, emailError, 'Email wajib diisi.');
      return false;
    }

    if (!emailPattern.test(value)) {
      setError(email, emailError, 'Format email tidak valid.');
      return false;
    }

    setError(email, emailError, '');
    return true;
  }

  function validatePassword() {
    const value = password.value;

    if (!value) {
      setError(password, passwordError, 'Password wajib diisi.');
      return false;
    }

    if (value.length < 6) {
      setError(password, passwordError, 'Password minimal 6 karakter.');
      return false;
    }

    setError(password, passwordError, '');
    return true;
  }

  email.addEventListener('input', function () {
    if (email.classList.contains('invalid')) {
      validateEmail();
    }
  });

  password.addEventListener('input', function () {
    if (password.classList.contains('invalid')) {
      validatePassword();
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const okEmail = validateEmail();
    const okPassword = validatePassword();

    if (!okEmail) {
      email.focus();
      return;
    }

    if (!okPassword) {
      password.focus();
      return;
    }

    const result = Auth.login(
      email.value,
      password.value
    );

    if (!result.success) {
      setError(email, emailError, result.message);
      setError(password, passwordError, result.message);
      password.value = '';
      password.focus();
      return;
    }

    window.location.href = HALAMAN_TUJUAN;
  });

});
