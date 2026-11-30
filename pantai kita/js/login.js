document.addEventListener('DOMContentLoaded', () => {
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

  toggle.addEventListener('click', () => {
    const show = password.type === 'password';
    password.type = show ? 'text' : 'password';
    toggle.setAttribute('aria-pressed', String(show));
    toggle.setAttribute('aria-label', show ? 'Sembunyikan password' : 'Tampilkan password');
    password.focus();
  });

  const setError = (input, el, message) => {
    el.textContent = message;
    input.classList.toggle('invalid', Boolean(message));
  };

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateEmail = () => {
    const value = email.value.trim();
    if (!value) { setError(email, emailError, 'Email wajib diisi.'); return false; }
    if (!emailPattern.test(value)) { setError(email, emailError, 'Format email tidak valid.'); return false; }
    setError(email, emailError, '');
    return true;
  };

  const validatePassword = () => {
    const value = password.value;
    if (!value) { setError(password, passwordError, 'Password wajib diisi.'); return false; }
    if (value.length < 6) { setError(password, passwordError, 'Password minimal 6 karakter.'); return false; }
    setError(password, passwordError, '');
    return true;
  };

  email.addEventListener('input', () => email.classList.contains('invalid') && validateEmail());
  password.addEventListener('input', () => password.classList.contains('invalid') && validatePassword());

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const okEmail = validateEmail();
    const okPass = validatePassword();

    if (!okEmail) { email.focus(); return; }
    if (!okPass) { password.focus(); return; }

    if (!Auth.login(email.value)) {
      setError(email, emailError, 'Penyimpanan browser tidak tersedia, login tidak dapat disimpan.');
      return;
    }
    window.location.href = HALAMAN_TUJUAN;
  });

// Login dengan Instagram
const instagramLogin = document.getElementById('instagramLogin');

instagramLogin?.addEventListener('click', function () {
  alert('Login Instagram belum tersedia. Fitur ini memerlukan integrasi Meta OAuth.');
});


// Login dengan Google
const googleLogin = document.getElementById('googleLogin');

googleLogin?.addEventListener('click', function () {
  alert('Login Google belum tersedia. Fitur ini memerlukan integrasi Google OAuth.');
});
});
