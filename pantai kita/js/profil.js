
document.addEventListener('DOMContentLoaded', function () {

  const Auth = window.PantaiKitaAuth;

  if (!Auth || !Auth.requireLogin('login.html')) return;

  const user = Auth.getUser();

  const form = document.getElementById('profilForm');
  const nama = document.getElementById('nama');
  const email = document.getElementById('email');
  const bio = document.getElementById('bio');

  const avatarImg = document.getElementById('avatarImg');
  const avatarBtn = document.getElementById('avatarBtn');
  const cameraBtn = document.getElementById('cameraBtn');
  const photoInput = document.getElementById('photoInput');

  const logoutBtn = document.getElementById('logoutBtn');
  const namaError = document.getElementById('namaError');
  const toast = document.getElementById('toast');

  // Mengisi data profil
  nama.value = user.name || '';
  email.value = user.email || '';
  bio.value = user.bio || '';

  avatarImg.src = Auth.avatarFor(user);

  // Notifikasi
  let toastTimer;

  function showToast(message, isError = false) {
    clearTimeout(toastTimer);

    toast.textContent = message;
    toast.classList.toggle('error', isError);
    toast.classList.add('show');

    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2500);
  }

  // Membuka file explorer
  function openPhotoPicker() {
    photoInput.click();
  }

  cameraBtn.addEventListener('click', openPhotoPicker);
  avatarBtn.addEventListener('click', openPhotoPicker);

  // Memilih dan memproses foto
  photoInput.addEventListener('change', function () {

    const file = photoInput.files[0];

    if (!file) return;

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp'
    ];

    if (!allowedTypes.includes(file.type)) {
      showToast('Gunakan foto JPG, PNG, atau WebP.', true);
      photoInput.value = '';
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      showToast('Ukuran foto maksimal 2 MB.', true);
      photoInput.value = '';
      return;
    }

    const objectURL = URL.createObjectURL(file);
    const image = new Image();

    image.onload = function () {

      try {
        const canvas = document.createElement('canvas');
        const size = 300;

        canvas.width = size;
        canvas.height = size;

        const ctx = canvas.getContext('2d');

        const scale = Math.max(
          size / image.width,
          size / image.height
        );

        const width = image.width * scale;
        const height = image.height * scale;

        ctx.drawImage(
          image,
          (size - width) / 2,
          (size - height) / 2,
          width,
          height
        );

        const photo = canvas.toDataURL('image/jpeg', 0.8);

        user.photo = photo;

        if (Auth.saveUser(user)) {

          avatarImg.src = photo;

          if (typeof Auth.renderNavbar === 'function') {
            Auth.renderNavbar();
          }

          showToast('Foto profil berhasil diperbarui!');

        } else {
          showToast('Foto gagal disimpan.', true);
        }

      } catch (error) {
        showToast('Foto gagal diproses.', true);
      }

      URL.revokeObjectURL(objectURL);
      photoInput.value = '';
    };

    image.onerror = function () {
      showToast('Foto tidak dapat dibuka.', true);
      URL.revokeObjectURL(objectURL);
      photoInput.value = '';
    };

    image.src = objectURL;
  });

  // Simpan perubahan profil
  form.addEventListener('submit', function (e) {

    e.preventDefault();

    const namaBaru = nama.value.trim();

    if (!namaBaru) {
      namaError.textContent = 'Nama lengkap wajib diisi.';
      nama.focus();
      return;
    }

    namaError.textContent = '';

    user.name = namaBaru;
    user.bio = bio.value.trim();

    if (Auth.saveUser(user)) {

      if (typeof Auth.renderNavbar === 'function') {
        Auth.renderNavbar();
      }

      showToast('Profil berhasil diperbarui!');

    } else {
      showToast('Perubahan gagal disimpan.', true);
    }
  });

  // Menghapus pesan error ketika mengetik
  nama.addEventListener('input', function () {
    namaError.textContent = '';
  });

  // Logout
  logoutBtn.addEventListener('click', function () {

    const yakin = confirm(
      'Apakah kamu yakin ingin keluar dari akun Pantai Kita?'
    );

    if (!yakin) return;

    Auth.logout();

    window.location.replace('index.html');
  });

});
