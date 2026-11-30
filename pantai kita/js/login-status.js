
(function () {
  'use strict';

  var KEY = 'pantaiKitaUser';
  var USERS_KEY = 'pantaiKitaAccounts';

  var DEFAULT_AVATAR = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
    '<rect width="64" height="64" fill="#B0ECEA"/>' +
    '<circle cx="32" cy="24" r="11" fill="#245B60"/>' +
    '<path d="M10 62c0-13 10-21 22-21s22 8 22 21z" fill="#245B60"/>' +
    '</svg>'
  );

  // Mengambil semua akun terdaftar
  function getAccounts() {
    try {
      var raw = localStorage.getItem(USERS_KEY);
      if (!raw) return [];

      var accounts = JSON.parse(raw);
      return Array.isArray(accounts) ? accounts : [];
    } catch (e) {
      return [];
    }
  }

  // Menyimpan daftar akun
  function saveAccounts(accounts) {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(accounts));
      return true;
    } catch (e) {
      return false;
    }
  }

  // Mengambil pengguna yang sedang login
  function getUser() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;

      var user = JSON.parse(raw);

      return user && typeof user.email === 'string' && user.email
        ? user : null;
    } catch (e) {
      return null;
    }
  }

  // Menyimpan sesi dan memperbarui data profil akun
  function saveUser(user) {
    try {
      localStorage.setItem(KEY, JSON.stringify(user));

      var accounts = getAccounts();

      var index = accounts.findIndex(function (account) {
        return account.email === user.email;
      });

      if (index !== -1) {
        accounts[index].name = user.name || '';
        accounts[index].bio = user.bio || '';
        accounts[index].photo = user.photo || '';
        saveAccounts(accounts);
      }

      return true;
    } catch (e) {
      return false;
    }
  }

  function isLoggedIn() {
    return getUser() !== null;
  }

  function nameFromEmail(email) {
    return email.split('@')[0]
      .replace(/[._\-+]+/g, ' ')
      .trim()
      .split(/\s+/)
      .map(function (w) {
        return w.charAt(0).toUpperCase() + w.slice(1);
      })
      .join(' ');
  }

  // Mendaftarkan akun baru
  function register(name, email, password) {
    name = String(name).trim();
    email = String(email).trim().toLowerCase();
    password = String(password);

    var accounts = getAccounts();

    var exists = accounts.some(function (account) {
      return account.email === email;
    });

    if (exists) {
      return {
        success: false,
        message: 'Email sudah terdaftar.'
      };
    }

    var newAccount = {
      name: name,
      email: email,
      password: password,
      bio: '',
      photo: '',
      createdAt: Date.now()
    };

    accounts.push(newAccount);

    if (!saveAccounts(accounts)) {
      return {
        success: false,
        message: 'Akun gagal disimpan. Periksa penyimpanan browser.'
      };
    }

    return {
      success: true,
      message: 'Pendaftaran berhasil!'
    };
  }

  // Login menggunakan email dan password terdaftar
  function login(email, password) {
    email = String(email).trim().toLowerCase();

    var accounts = getAccounts();

    var account = accounts.find(function (item) {
      return item.email === email;
    });

    if (!account || account.password !== password) {
      return {
        success: false,
        message: 'Email atau password salah.'
      };
    }

    var user = {
      name: account.name,
      email: account.email,
      bio: account.bio || '',
      photo: account.photo || '',
      loginAt: Date.now()
    };

    if (!saveUser(user)) {
      return {
        success: false,
        message: 'Login gagal disimpan. Periksa penyimpanan browser.'
      };
    }

    return {
      success: true,
      user: user
    };
  }

  // Logout
  function logout() {
    try {
      localStorage.removeItem(KEY);
    } catch (e) {}
  }

  // Memastikan pengguna sudah login
  function requireLogin(redirectTo) {
    if (!isLoggedIn()) {
      window.location.replace(redirectTo || 'login.html');
      return false;
    }

    return true;
  }

  // Avatar default
  function avatarFor(user) {
    return user && user.photo
      ? user.photo
      : DEFAULT_AVATAR;
  }

  // Menampilkan avatar pada navbar
  function renderNavbar() {
    var user = getUser();

    document.documentElement.classList.toggle(
      'is-logged-in',
      !!user
    );

    var nav = document.querySelector('.navbar .nav-right');

    if (!nav) return;

    var old = nav.querySelector('.nav-avatar');

    if (old) old.remove();

    if (!user) return;

    var link = document.createElement('a');

    link.href = 'profil.html';
    link.className = 'nav-avatar';

    link.setAttribute(
      'aria-label',
      'Profil saya' + (user.name ? ' (' + user.name + ')' : '')
    );

    link.title = user.name || 'Profil saya';

    var img = document.createElement('img');

    img.alt = '';
    img.src = avatarFor(user);

    img.onerror = function () {
      img.onerror = null;
      img.src = DEFAULT_AVATAR;
    };

    link.appendChild(img);

    var loginBtn = nav.querySelector('.btn-login');

    if (loginBtn) {
      loginBtn.insertAdjacentElement('afterend', link);
    } else {
      nav.appendChild(link);
    }
  }

  if (isLoggedIn()) {
    document.documentElement.classList.add('is-logged-in');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderNavbar);
  } else {
    renderNavbar();
  }

  window.addEventListener('storage', function (e) {
    if (e.key === KEY || e.key === null) {
      renderNavbar();
    }
  });

  // API Pantai Kita
  window.PantaiKitaAuth = {
    KEY: KEY,
    USERS_KEY: USERS_KEY,
    DEFAULT_AVATAR: DEFAULT_AVATAR,

    getUser: getUser,
    getAccounts: getAccounts,
    saveUser: saveUser,
    saveAccounts: saveAccounts,

    isLoggedIn: isLoggedIn,
    register: register,
    login: login,
    logout: logout,

    requireLogin: requireLogin,
    avatarFor: avatarFor,
    renderNavbar: renderNavbar
  };

})();
