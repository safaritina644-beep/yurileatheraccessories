/* =========================================================
   YURI LEATHER ACCESSORIES — script.js
   ========================================================= */

/* =========================================================
   INIT
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  initApp();

  // CATEGORY NAVIGATION
  document.body.addEventListener('click', function (e) {
    var categoryLink = e.target.closest('[data-category]');
    if (!categoryLink) return;

    var category = categoryLink.getAttribute('data-category');
    if (!category) return;

    e.preventDefault();
    window.location.hash = category;
  });

  AppState.subscribe(function (event) {
    if (event.key === 'cart') updateCartUI();
    if (event.key === 'liked') updateLikedCount();
  });

  window.addEventListener('hashchange', handleHashChange);
  window.addEventListener('popstate', handleHashChange);
  window.addEventListener('appstateupdate', function (e) {
    if (!e.detail || !e.detail.key) return;
    if (e.detail.key === 'cart') updateCartUI();
    if (e.detail.key === 'liked') updateLikedCount();
  });
  window.addEventListener('storage', function (e) {
    if (e.key === 'cart') updateCartUI();
    if (e.key === 'liked') updateLikedCount();
  });
  if (window.location.hash) {
    handleHashChange();
  }
});

function initApp() {
  initTheme();
  initUI();
  initEvents();
}

/* =========================================================
   THEME
   ========================================================= */
function initTheme() {
  applyTheme();
}

/* =========================================================
   UI SETUP
   ========================================================= */
function initUI() {
  updateCartUI();
  updateLikedCount();
  document.getElementById('home')?.classList.add('active');
}

/* =========================================================
   EVENTS
   ========================================================= */
function initEvents() {
  attachHeaderEvents();
  attachCartEvents();
  attachMenuEvents();
  attachSearchEvents();
  attachModalEvents();
  attachVideoEvent();
  attachGalleryEvents();
}

function handleHashChange() {
  var hash = decodeURIComponent(window.location.hash.replace(/^#/, '').trim());
  if (!hash) {
    showHome();
    return;
  }
  openCategory(hash, false);
}