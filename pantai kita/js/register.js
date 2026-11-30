
document.addEventListener('DOMContentLoaded', function () {

  const Auth = window.PantaiKitaAuth;

  if (!Auth) {
    alert('Sistem akun tidak berhasil dimuat.');
    return;
  }

  // Jika sudah login, kembali ke beranda
  if (Auth.isLoggedIn()) {
    window.location.replace('index.html');
    return;
  }

  const form = document.getElementById('registerForm');

  const nama = document.getElementById('nama');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const confirmPassword = document.getElementById('confirmPassword');

  const namaError = document.getElementById('namaError');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const confirmError = document.getElementById('confirmError');

  const toast = document.getElementById('registerToast');

  // Notifikasi
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(function () {
      toast.classList.remove('show');
    }, 2500);
  }

  // Validasi
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(input, element, message) {
    element.textContent = message;
    input.classList.toggle('invalid', Boolean(message));
  }

  function validateNama() {
    const value = nama.value.trim();

    if (!value) {
      setError(nama, namaError, 'Nama lengkap wajib diisi.');
      return false;
    }

    setError(nama, namaError, '');
    return true;
  }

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

  function validateConfirm() {
    const value = confirmPassword.value;

    if (!value) {
      setError(
        confirmPassword,
        confirmError,
        'Konfirmasi password wajib diisi.'
      );
      return false;
    }

    if (value !== password.value) {
      setError(
        confirmPassword,
        confirmError,
        'Konfirmasi password tidak sama.'
      );
      return false;
    }

    setError(confirmPassword, confirmError, '');
    return true;
  }

  // Tombol tampil/sembunyikan password
  function setupToggle(buttonId, input) {
    const button = document.getElementById(buttonId);

    button.addEventListener('click', function () {
      const show = input.type === 'password';

      input.type = show ? 'text' : 'password';

      button.setAttribute('aria-pressed', String(show));

      button.setAttribute(
        'aria-label',
        show ? 'Sembunyikan password' : 'Tampilkan password'
      );
    });
  }

  setupToggle('togglePassword', password);
  setupToggle('toggleConfirmPassword', confirmPassword);

  // Validasi saat mengetik
  nama.addEventListener('input', validateNama);
  email.addEventListener('input', validateEmail);
  password.addEventListener('input', function () {
    validatePassword();

    if (confirmPassword.value) {
      validateConfirm();
    }
  });

  confirmPassword.addEventListener('input', validateConfirm);

  // Proses pendaftaran
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const validNama = validateNama();
    const validEmail = validateEmail();
    const validPassword = validatePassword();
    const validConfirm = validateConfirm();

    if (!validNama) {
      nama.focus();
      return;
    }

    if (!validEmail) {
      email.focus();
      return;
    }

    if (!validPassword) {
      password.focus();
      return;
    }

    if (!validConfirm) {
      confirmPassword.focus();
      return;
    }

    // Menyimpan akun baru
    const result = Auth.register(
      nama.value,
      email.value,
      password.value
    );

    if (!result.success) {
      setError(email, emailError, result.message);
      email.focus();
      return;
    }

    showToast('Pendaftaran berhasil! Mengalihkan ke Login...');

    form.querySelector('button[type="submit"]').disabled = true;

    setTimeout(function () {
      window.location.href = 'login.html';
    }, 1500);

  });

});
