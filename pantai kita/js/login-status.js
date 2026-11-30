(function () {
  'use strict';

  var KEY = 'pantaiKitaUser';

  var DEFAULT_AVATAR = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
    '<rect width="64" height="64" fill="#B0ECEA"/>' +
    '<circle cx="32" cy="24" r="11" fill="#245B60"/>' +
    '<path d="M10 62c0-13 10-21 22-21s22 8 22 21z" fill="#245B60"/>' +
    '</svg>'
  );

  function getUser() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var user = JSON.parse(raw);
      return user && typeof user.email === 'string' && user.email ? user : null;
    } catch (e) {
      return null;
    }
  }

  function saveUser(user) {
    try {
      localStorage.setItem(KEY, JSON.stringify(user));
      return true;
    } catch (e) {
      return false; 
    }
  }

  function isLoggedIn() { return getUser() !== null; }

  function nameFromEmail(email) {
    return email.split('@')[0]
      .replace(/[._\-+]+/g, ' ')
      .trim()
      .split(/\s+/)
      .map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); })
      .join(' ');
  }

  function login(email) {
    email = String(email).trim().toLowerCase();
    return saveUser({
      email: email,
      name: nameFromEmail(email),
      bio: '',
      photo: '',
      loginAt: Date.now()
    });
  }

  function logout() {
    try { localStorage.removeItem(KEY); } catch (e) {}
  }

  function requireLogin(redirectTo) {
    if (!isLoggedIn()) {
      window.location.replace(redirectTo || 'login.html');
      return false;
    }
    return true;
  }

  function avatarFor(user) {
    return user && user.photo ? user.photo : DEFAULT_AVATAR;
  }

  function renderNavbar() {
    var user = getUser();
    document.documentElement.classList.toggle('is-logged-in', !!user);

    var nav = document.querySelector('.navbar .nav-right');
    if (!nav) return;

    var old = nav.querySelector('.nav-avatar');
    if (old) old.remove();
    if (!user) return; 

    var link = document.createElement('a');
    link.href = 'profil.html';
    link.className = 'nav-avatar';
    link.setAttribute('aria-label', 'Profil saya' + (user.name ? ' (' + user.name + ')' : ''));
    link.title = user.name || 'Profil saya';

    var img = document.createElement('img');
    img.alt = '';
    img.src = avatarFor(user);
    img.onerror = function () { img.onerror = null; img.src = DEFAULT_AVATAR; };
    link.appendChild(img);

    var loginBtn = nav.querySelector('.btn-login');
    if (loginBtn) loginBtn.insertAdjacentElement('afterend', link);
    else nav.appendChild(link);
  }

  if (isLoggedIn()) document.documentElement.classList.add('is-logged-in');

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderNavbar);
  } else {
    renderNavbar();
  }

  window.addEventListener('storage', function (e) {
    if (e.key === KEY || e.key === null) renderNavbar();
  });

  window.PantaiKitaAuth = {
    KEY: KEY,
    DEFAULT_AVATAR: DEFAULT_AVATAR,
    getUser: getUser,
    saveUser: saveUser,
    isLoggedIn: isLoggedIn,
    login: login,
    logout: logout,
    requireLogin: requireLogin,
    avatarFor: avatarFor,
    renderNavbar: renderNavbar
  };
})();
