/* =========================================================
   CART
   ========================================================= */
function addToCart(item, qty, size) {
  var cart = AppState.getCart();
  var label = size ? item.name + ' (Size ' + size + ')' : item.name;
  var existing = cart.find(function (c) { return c.label === label; });
  if (existing) {
    showToast(item.name + ' — qty updated to ' + (existing.qty + qty));
  } else {
    showToast('✓ ' + label + ' added to cart!');
  }
  AppState.addCartItem(item, qty, size);
  updateCartUI();
  openCart();
}

function removeFromCart(idx) {
  AppState.removeCartItem(idx);
  updateCartUI();
}

function changeCartQty(idx, delta) {
  AppState.changeCartItemQty(idx, delta);
  updateCartUI();
}

function updateCartUI() {
  var cart = AppState.getCart();
  var totalQty = cart.reduce(function (s, c) { return s + c.qty; }, 0);
  var total    = cart.reduce(function (s, c) { return s + c.price * c.qty; }, 0);

  document.getElementById('cartCount').textContent = totalQty;
  document.getElementById('cart-total').textContent = 'TOTAL: $' + total.toFixed(2);

  var list = document.getElementById('cart-list');
  if (cart.length === 0) {
    list.innerHTML = '<p class="cart-empty-msg">Your cart is empty</p>';
    return;
  }

  list.innerHTML = '';
  cart.forEach(function (item, idx) {
    var row = document.createElement('div');
    row.className = 'cart-item-row';
    row.innerHTML =
      '<span>' + escHtml(item.label) + ' x' + item.qty + ' = $' + (item.price * item.qty).toFixed(2) + '</span>' +
      '<div class="cart-item-actions">' +
        '<button data-idx="' + idx + '" data-delta="-1">−</button>' +
        '<button data-idx="' + idx + '" data-delta="1">+</button>' +
        '<button class="remove-btn" data-remove="' + idx + '">✕</button>' +
      '</div>';
    list.appendChild(row);
  });

  list.querySelectorAll('[data-delta]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      changeCartQty(parseInt(btn.dataset.idx,10), parseInt(btn.dataset.delta,10));
    });
  });
  list.querySelectorAll('[data-remove]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      removeFromCart(parseInt(btn.dataset.remove));
    });
  });
}

function openCart() {
  document.getElementById('overlay-bg').classList.add('active');
  document.getElementById('cart-sidebar').classList.add('active');
}

function closeCart() {
  document.getElementById('overlay-bg').classList.remove('active');
  document.getElementById('cart-sidebar').classList.remove('active');
}

function buildOrderMessage() {
  var cart = AppState.getCart();
  return 'Hello, I want to order:\n' +
    cart.map(function (c) { return c.qty + 'x ' + c.label + ' - $' + (c.price * c.qty).toFixed(2); }).join('\n') +
    '\n\nTOTAL: $' + cart.reduce(function (s, c) { return s + c.price * c.qty; }, 0).toFixed(2);
}

function checkoutWhatsApp() {
  var cart = AppState.getCart();
  if (!cart.length) { showToast('Cart is empty. Add items first.'); return; }
  window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(buildOrderMessage()), '_blank');
}

function checkoutEmail() {
  var cart = AppState.getCart();
  if (!cart.length) { showToast('Cart is empty. Add items first.'); return; }
  window.location.href = 'mailto:' + EMAIL + '?subject=Order&body=' + encodeURIComponent(buildOrderMessage());
}

function payOnline() {
  var cart = AppState.getCart();
  if (!cart.length) { showToast('Cart is empty. Add items first.'); return; }
  showToast('Online payment coming soon. Please checkout via WhatsApp or Email.');
}