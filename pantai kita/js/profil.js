
document.addEventListener('DOMContentLoaded', function () {
  const Auth = window.PantaiKitaAuth;

  if (!Auth.requireLogin('login.html')) return;

  const user = Auth.getUser();

  const form = document.getElementById('profilForm');
  const nama = document.getElementById('nama');
  const email = document.getElementById('email');
  const bio = document.getElementById('bio');
  const avatarImg = document.getElementById('avatarImg');
  const cameraBtn = document.getElementById('cameraBtn');
  const photoInput = document.getElementById('photoInput');
  const logoutBtn = document.getElementById('logoutBtn');
  const namaError = document.getElementById('namaError');
  const toast = document.getElementById('toast');

  nama.value = user.name || '';
  email.value = user.email || '';
  bio.value = user.bio || '';
  avatarImg.src = Auth.avatarFor(user);

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(function () {
      toast.classList.remove('show');
    }, 2500);
  }

  cameraBtn.addEventListener('click', function () {
    photoInput.click();
  });

  photoInput.addEventListener('change', function () {
    const file = photoInput.files[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('File harus berupa gambar.');
      photoInput.value = '';
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      showToast('Ukuran foto maksimal 2 MB.');
      photoInput.value = '';
      return;
    }

    const image = new Image();
    const objectURL = URL.createObjectURL(file);

    image.onload = function () {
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

      const photo = canvas.toDataURL('image/jpeg', 0.75);

      user.photo = photo;

      if (Auth.saveUser(user)) {
        avatarImg.src = photo;
        Auth.renderNavbar();
        showToast('Foto profil berhasil diperbarui!');
      } else {
        showToast('Foto gagal disimpan.');
      }

      URL.revokeObjectURL(objectURL);
    };

    image.onerror = function () {
      showToast('Foto tidak dapat dibuka.');
      URL.revokeObjectURL(objectURL);
    };

    image.src = objectURL;
  });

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
      Auth.renderNavbar();
      showToast('Profil berhasil diperbarui!');
    } else {
      showToast('Perubahan gagal disimpan.');
    }
  });

  nama.addEventListener('input', function () {
    namaError.textContent = '';
  });

  logoutBtn.addEventListener('click', function () {
    const yakin = confirm('Apakah kamu yakin ingin logout?');

    if (!yakin) return;

    Auth.logout();
    window.location.replace('index.html');
  });
});
