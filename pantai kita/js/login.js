document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const toggle = document.getElementById('togglePassword');
  const eyeOff = toggle.querySelector('.eye-off');
  const eyeOn = toggle.querySelector('.eye-on');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const submitBtn = form.querySelector('.login-submit');

  const HALAMAN_TUJUAN = 'index.html';

  toggle.addEventListener('click', () => {
    const show = password.type === 'password';
    password.type = show ? 'text' : 'password';
    eyeOff.toggleAttribute('hidden', show);   
    eyeOn.toggleAttribute('hidden', !show);   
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

    let info = document.getElementById('loginSuccess');
    if (!info) {
      info = document.createElement('p');
      info.id = 'loginSuccess';
      info.className = 'login-success';
      info.setAttribute('role', 'status');
      form.insertBefore(info, submitBtn);
    }
    info.textContent = 'Login berhasil! Mengalihkan ke beranda...';
    submitBtn.disabled = true;

    setTimeout(() => { window.location.href = HALAMAN_TUJUAN; }, 1000);
  });
});
