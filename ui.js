/* =========================================================
   THEME
   ========================================================= */
var darkMode = (localStorage.getItem('theme') === 'dark');

function applyTheme() {
  document.body.classList.toggle('dark-mode', darkMode);
  var btn = document.getElementById('themeToggle');
  if (btn) btn.textContent = darkMode ? 'Light Mode' : 'Dark Mode';
}

function toggleTheme() {
  darkMode = !darkMode;
  localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  applyTheme();
}

applyTheme();

/* =========================================================
   CREAM OVERLAY — page transition helper
   ========================================================= */
var FADE_IN_MS = 380;

function navigateWith(callback, opts) {
  var creamEl  = document.getElementById('cream-overlay');
  var menuEl   = document.getElementById('menu-overlay');
  var searchEl = document.getElementById('search-overlay');
  var overlayBg = document.getElementById('overlay-bg');
  var fadeInMs = (opts && opts.fadeInMs) || FADE_IN_MS;

  if (opts && opts.closeSearch) {
    searchEl.classList.remove('active');
    overlayBg.classList.remove('active');
  }

  if (opts && opts.closeMenu) {
    menuEl.classList.remove('active');
    overlayBg.classList.remove('active');
  }

  creamEl.classList.add('active');

  setTimeout(function () {
    callback();
    creamEl.classList.remove('active');
  }, fadeInMs);
}

/* =========================================================
   NAVIGATION
   ========================================================= */
function showHome() {
  navigateWith(function () {
    document.getElementById('home').classList.add('active');
    document.getElementById('deep-dive').classList.remove('active');
    document.getElementById('cart-sidebar').classList.remove('active');
    if (window.location.hash) {
      window.history.replaceState(null, document.title, window.location.pathname + window.location.search);
    }
  }, { closeMenu: true, closeSearch: true });
}

const CATEGORY_KEYS = {
  shoes: 'shoes',
  belts: 'belts',
  jewelry: 'jewelry',
  travel: 'travel',
  bags: 'bags',
  briefcases: 'briefcases',
  wallets: 'wallets',
  craft: 'craft',
  heritage: 'heritage',
  atelier: 'atelier',
  aesthetics: 'aesthetics',
  home: 'home'
};

function openMenu() {
  document.getElementById('menu-overlay').classList.add('active');
  document.getElementById('overlay-bg').classList.add('active');
}

function openCategory(cat, pushState) {
  if (!cat) {
    showHome();
    return;
  }

  var normalized = String(cat).trim().toLowerCase();
  var key = CATEGORY_KEYS[normalized];
  if (!key) {
    showHome();
    return;
  }

  var items = PRODUCTS[key] || [];

  navigateWith(function () {
    if (items.length) {
      renderGallery(items, key);
    } else {
      renderNoResults(cat);
    }
    document.getElementById('home').classList.remove('active');
    document.getElementById('deep-dive').classList.add('active');
    document.getElementById('cart-sidebar').classList.remove('active');
  }, { closeMenu: true, closeSearch: true });

  if (pushState) {
    window.history.pushState({ category: cat }, '', '#' + cat);
  }
}

function openWishlist() {
  navigateWith(function () {
    var likedItems = [];
    var likedArray = AppState.getLiked();
    for (var cat in PRODUCTS) {
      PRODUCTS[cat].forEach(function (item) {
        var likedKey = cat + '|' + item.name;
        if (likedArray.indexOf(likedKey) !== -1 || likedArray.indexOf(item.name) !== -1) {
          likedItems.push({ item: item, category: cat });
        }
      });
    }
    var gallery = document.getElementById('gallery');
    if (!gallery) return;
    gallery.innerHTML = '';
    if (likedItems.length === 0) {
      gallery.innerHTML = '<p style="text-align:center;padding:20px;color:var(--text-light);">No liked items yet.</p>';
    } else {
      likedItems.forEach(function (r) {
        gallery.appendChild(buildProductCard(r.item, r.category));
      });
    }
    document.getElementById('home').classList.remove('active');
    document.getElementById('deep-dive').classList.add('active');
    document.getElementById('cart-sidebar').classList.remove('active');
  }, { closeMenu: true });
}

function closeAllOverlays() {
  document.getElementById('overlay-bg').classList.remove('active');
  document.getElementById('menu-overlay').classList.remove('active');
  document.getElementById('search-overlay').classList.remove('active');
  document.getElementById('cart-sidebar').classList.remove('active');
}

/* =========================================================
   WISHLIST
   ========================================================= */
function toggleWishlist(category, name, btn) {
  var added = AppState.toggleLiked(category, name);
  if (added) {
    btn.textContent = '♥';
    btn.classList.add('active');
    showToast('★ ' + name + ' added to LIKED');
  } else {
    btn.textContent = '♡';
    btn.classList.remove('active');
    showToast('☆ ' + name + ' removed from LIKED');
  }
  updateLikedCount();
}

function updateLikedCount() {
  document.getElementById('likedCount').textContent = AppState.getLiked().length;
}

/* =========================================================
   IMAGE MODAL
   ========================================================= */
function openImageModal(src) {
  var modal = document.getElementById('image-modal');
  document.getElementById('modal-image').src = src;
  modal.classList.add('open');
}

function closeImageModal() {
  document.getElementById('image-modal').classList.remove('open');
}

/* =========================================================
   TOAST
   ========================================================= */
var toastTimer = null;
function showToast(msg) {
  var el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.classList.remove('show'); }, 3000);
}

/* =========================================================
   EVENT BINDINGS
   ========================================================= */
function attachHeaderEvents() {
  var menuBtn = document.getElementById('menuBtn');
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      document.getElementById('menu-overlay').classList.add('active');
      document.getElementById('overlay-bg').classList.add('active');
    });
  }

  var searchBtn = document.getElementById('searchBtn');
  if (searchBtn) {
    searchBtn.addEventListener('click', function () {
      document.getElementById('overlay-bg').classList.add('active');
      document.getElementById('search-overlay').classList.add('active');
      setTimeout(function () { document.getElementById('searchInput').focus(); }, 100);
    });
  }

  var cartBtn = document.getElementById('cartBtn');
  if (cartBtn) cartBtn.addEventListener('click', openCart);

  var likedBtn = document.getElementById('likedBtn');
  if (likedBtn) likedBtn.addEventListener('click', openWishlist);

  var logoBtn = document.getElementById('logoBtn');
  if (logoBtn) {
    logoBtn.addEventListener('click', function (e) {
      e.preventDefault();
      showHome();
    });
  }

  var backBtn = document.getElementById('backBtn');
  if (backBtn) backBtn.addEventListener('click', showHome);

  var overlay = document.getElementById('overlay-bg');
  if (overlay) overlay.addEventListener('click', closeAllOverlays);
}

function attachCartEvents() {
  var cartCloseBtn = document.getElementById('cartCloseBtn');
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);

  var orderToggleBtn = document.getElementById('orderToggleBtn');
  var orderOptions = document.getElementById('orderOptions');
  if (orderToggleBtn && orderOptions) {
    orderToggleBtn.addEventListener('click', function () {
      orderOptions.classList.toggle('active');
      this.textContent = orderOptions.classList.contains('active') ? 'HIDE ORDER' : 'ORDER';
    });
  }

  var whatsappBtn = document.getElementById('whatsappBtn');
  if (whatsappBtn) whatsappBtn.addEventListener('click', checkoutWhatsApp);

  var emailBtn = document.getElementById('emailBtn');
  if (emailBtn) emailBtn.addEventListener('click', checkoutEmail);

  var payOnlineBtn = document.getElementById('payOnlineBtn');
  if (payOnlineBtn) payOnlineBtn.addEventListener('click', payOnline);
}

function attachMenuEvents() {
  var closeMenuBtn = document.getElementById('closeMenu');
  if (closeMenuBtn) {
    closeMenuBtn.addEventListener('click', function () {
      document.getElementById('menu-overlay').classList.remove('active');
      document.getElementById('overlay-bg').classList.remove('active');
    });
  }

  var themeToggleBtn = document.getElementById('themeToggle');
  if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);

  var whatsappBtn = document.getElementById('whatsappContactBtn');
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', function () {
      window.open('https://wa.me/254768511708', '_blank');
    });
  }

  var emailBtn = document.getElementById('emailContactBtn');
  if (emailBtn) {
    emailBtn.addEventListener('click', function () {
      window.open('mailto:yurileather@yahoo.com', '_blank');
    });
  }
}

function attachSearchEvents() {
  var doSearchBtn = document.getElementById('doSearchBtn');
  if (doSearchBtn) doSearchBtn.addEventListener('click', performSearch);

  var closeSearch = document.getElementById('closeSearch');
  if (closeSearch) {
    closeSearch.addEventListener('click', function () {
      document.getElementById('overlay-bg').classList.remove('active');
      document.getElementById('search-overlay').classList.remove('active');
    });
  }

  var searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); performSearch(); }
    });
  }
}

function attachModalEvents() {
  var modalCloseBtn = document.getElementById('modalCloseBtn');
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeImageModal);

  var imageModal = document.getElementById('image-modal');
  if (imageModal) {
    imageModal.addEventListener('click', function (e) {
      if (e.target === this) closeImageModal();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeImageModal();
      closeAllOverlays();
    }
  });
}

function attachVideoEvent() {
  var btn = document.getElementById('playVideoBtn');
  var video = document.getElementById('hero-video');
  if (!btn || !video) return;

  btn.addEventListener('click', function () {
    if (video.paused) { video.play(); btn.textContent = 'Pause Video'; }
    else              { video.pause(); btn.textContent = 'Play Video'; }
  });
}

function attachGalleryEvents() {
  var gallery = document.getElementById('gallery');
  if (!gallery) return;

  gallery.addEventListener('click', function (e) {
    var target = e.target;
    var card = target.closest('.item-container');
    if (!card) return;

    var itemName = card.dataset.itemName;
    var itemCategory = card.dataset.itemCategory;
    var itemPrice = parseFloat(card.dataset.itemPrice);
    var item = PRODUCTS[itemCategory] && PRODUCTS[itemCategory].find(function (p) { return p.name === itemName; });

    if (target.closest('.fav-btn')) {
      var favBtn = target.closest('.fav-btn');
      toggleWishlist(itemCategory, itemName, favBtn);
      return;
    }

    if (target.closest('.view-options-btn')) {
      card.classList.add('options-active');
      return;
    }

    if (target.closest('.close-options-btn')) {
      card.classList.remove('options-active');
      return;
    }

    var qtyBtn = target.closest('.qty-btn');
    if (qtyBtn) {
      var qtyEl = card.querySelector('.quantity-value');
      if (!qtyEl) return;
      var qty = parseInt(qtyEl.textContent, 10);
      qty += parseInt(qtyBtn.dataset.delta, 10);
      if (qty < 1) qty = 1;
      qtyEl.textContent = qty;
      return;
    }

    if (target.closest('.add-cart-btn')) {
      if (!item) return;
      var sizeType = getSizeType(itemCategory);
      var size = card.querySelector('.size-select')?.value || null;
      if (sizeType !== 'none' && !size) {
        showToast('Please select size');
        return;
      }
      var qty = parseInt(card.querySelector('.quantity-value').textContent, 10);
      addToCart(item, qty, size);
      card.classList.remove('options-active');
      return;
    }
  });
}

