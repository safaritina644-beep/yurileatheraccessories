/* =========================================================
   HELPERS
   ========================================================= */
function saveJSON(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
}

function loadJSON(key, fallback) {
  try {
    var v = localStorage.getItem(key);
    if (v) return JSON.parse(v);
  } catch (e) {}
  return fallback;
}

/* =========================================================
   APPLICATION STATE
   ========================================================= */
var AppState = (function () {
  var state = {
    cart: loadJSON('cart', []),
    liked: loadJSON('liked', [])
  };

  if (!Array.isArray(state.cart)) state.cart = [];
  if (!Array.isArray(state.liked)) state.liked = [];

  var subscribers = [];

  function notifySubscribers(key) {
    subscribers.forEach(function (callback) {
      try { callback({ key: key }); } catch (e) {}
    });
  }

  function persistCart() {
    saveJSON('cart', state.cart);
    notifySubscribers('cart');
  }

  function persistLiked() {
    saveJSON('liked', state.liked);
    notifySubscribers('liked');
  }

  function normalizeQty(qty) {
    qty = parseInt(qty, 10);
    return Number.isFinite(qty) && qty > 0 ? qty : 1;
  }

  function normalizePrice(price) {
    return typeof price === 'number' && isFinite(price) && price >= 0 ? price : 0;
  }

  function createLikedKey(category, name) {
    var normalizedCategory = String(category || '').trim().toLowerCase();
    var normalizedName = String(name || '').trim();
    return normalizedCategory && normalizedName ? normalizedCategory + '|' + normalizedName : '';
  }

  function isValidItem(item) {
    return item && typeof item.name === 'string' && item.name.trim() &&
      typeof item.price === 'number' && isFinite(item.price) && item.price >= 0;
  }

  function addCartItem(item, qty, size) {
    if (!isValidItem(item)) return false;
    qty = normalizeQty(qty);
    var label = size ? item.name + ' (Size ' + size + ')' : item.name;
    var existing = state.cart.find(function (c) { return c.label === label; });
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ label: label, name: item.name, price: normalizePrice(item.price), qty: qty });
    }
    persistCart();
    return true;
  }

  function removeCartItem(idx) {
    if (typeof idx !== 'number' || idx < 0 || idx >= state.cart.length) return false;
    state.cart.splice(idx, 1);
    persistCart();
    return true;
  }

  function changeCartItemQty(idx, delta) {
    if (typeof idx !== 'number' || idx < 0 || idx >= state.cart.length) return false;
    delta = parseInt(delta, 10);
    if (!Number.isFinite(delta) || delta === 0) return false;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      removeCartItem(idx);
      return true;
    }
    persistCart();
    return true;
  }

  window.addEventListener('storage', function (e) {
    if (e.key === 'cart') {
      state.cart = loadJSON('cart', []);
      if (!Array.isArray(state.cart)) state.cart = [];
      notifySubscribers('cart');
      window.dispatchEvent(new CustomEvent('appstateupdate', { detail: { key: 'cart' } }));
    }
    if (e.key === 'liked') {
      state.liked = loadJSON('liked', []);
      if (!Array.isArray(state.liked)) state.liked = [];
      notifySubscribers('liked');
      window.dispatchEvent(new CustomEvent('appstateupdate', { detail: { key: 'liked' } }));
    }
  });

  return {
    getCart: function () {
      return state.cart;
    },
    getLiked: function () {
      return state.liked;
    },
    isLiked: function (category, name) {
      if (arguments.length === 1) {
        return state.liked.indexOf(category) !== -1;
      }
      var likedKey = createLikedKey(category, name);
      return state.liked.indexOf(likedKey) !== -1 || state.liked.indexOf(name) !== -1;
    },
    toggleLiked: function (category, name) {
      var likedKey = arguments.length === 1 ? category : createLikedKey(category, name);
      var idx = state.liked.indexOf(likedKey);
      if (idx === -1 && arguments.length === 2) {
        idx = state.liked.indexOf(name);
      }
      if (idx !== -1) {
        state.liked.splice(idx, 1);
        persistLiked();
        return false;
      }
      state.liked.push(likedKey);
      persistLiked();
      return true;
    },
    addCartItem: addCartItem,
    removeCartItem: removeCartItem,
    changeCartItemQty: changeCartItemQty,
    subscribe: function (callback) {
      if (typeof callback === 'function') subscribers.push(callback);
    },
    unsubscribe: function (callback) {
      if (typeof callback !== 'function') return;
      var idx = subscribers.indexOf(callback);
      if (idx !== -1) subscribers.splice(idx, 1);
    },
    saveCart: persistCart,
    saveLiked: persistLiked
  };
})();

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* =========================================================
   CONTACT DETAILS — change these to update your contacts
   ========================================================= */
const WHATSAPP = '254768511708';
const EMAIL    = 'yurileather@yahoo.com';

/* =========================================================
   CONTACT FUNCTION
   ========================================================= */
function openContact(type, action, query) {
  let url;
  if (type === 'whatsapp') {
    let text = action === 'notify' ? 'Notify me about "' + query + '"' : 'I want a custom design for "' + query + '"';
    url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text);
  } else {
    let subject = action === 'notify' ? 'Notify me about ' + query : 'Custom design for ' + query;
    url = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject);
  }
  window.open(url, '_blank');
}