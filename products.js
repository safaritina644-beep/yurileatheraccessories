/* =========================================================
   PRODUCT DATA
   ========================================================= */
const PRODUCTS = {
  shoes: [
    { name: 'Classic Oxford', price: 80, photo: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=400&q=80' },
    { name: 'Running Shoe', price: 60, photo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80' },
    { name: 'Slip-On', price: 65, photo: 'https://images.unsplash.com/photo-1515091943-9d5c0ad475af?auto=format&fit=crop&w=400&q=80' },
  ],

  belts: [
    { name: 'Dog Collar', price: 40, photo: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80' },
    { name: 'Slim Belt', price: 45, photo: 'https://images.unsplash.com/photo-1619741497869-a6c6c0df31d0?auto=format&fit=crop&w=400&q=80' },
    { name: 'Wide Belt', price: 65, photo: 'https://images.unsplash.com/photo-1583394293214-0bded42dce01?auto=format&fit=crop&w=400&q=80' },
  ],

  jewelry: [
    { name: 'Silver Bracelet', price: 120, photo: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=400&q=80' },
    { name: 'Cufflinks', price: 70, photo: 'https://images.unsplash.com/photo-1561828995-aa79a2db86dd?auto=format&fit=crop&w=400&q=80' },
    { name: 'Pendant', price: 60, photo: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=400&q=80' },
  ],

  travel: [
    { name: 'Travel Bag', price: 90, photo: 'https://images.unsplash.com/photo-1520975922284-9e0ce8272f4c?auto=format&fit=crop&w=400&q=80' },
    { name: 'Toiletry Bag', price: 35, photo: 'https://images.unsplash.com/photo-1585386959984-a41552231658?auto=format&fit=crop&w=400&q=80' },
    { name: 'Neck Pillow', price: 25, photo: 'https://images.unsplash.com/photo-1587467512961-120760940315?auto=format&fit=crop&w=400&q=80' },
  ],
  bags: [
    { name: 'Messenger Bag', price: 120, photo: 'https://images.unsplash.com/photo-1590874103328-572d316082be?auto=format&fit=crop&w=400&q=80' },
    { name: 'Tuscany Tote', price: 140, photo: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=400&q=80' },
    { name: 'Convertible Backpack', price: 160, photo: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80' },
  ],
  briefcases: [
    { name: 'Executive Briefcase', price: 250, photo: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=400&q=80' },
    { name: 'Leather Portfolio', price: 180, photo: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=400&q=80' },
    { name: 'Slim Document Case', price: 135, photo: 'https://images.unsplash.com/photo-1555529771-3bfa4f739d20?auto=format&fit=crop&w=400&q=80' },
  ],
  wallets: [
    { name: 'Slim Wallet', price: 40, photo: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=400&q=80' },
    { name: 'Leather Cardholder', price: 30, photo: 'https://images.unsplash.com/photo-1518546305928-0e2e8496b4fd?auto=format&fit=crop&w=400&q=80' },
    { name: 'Zip Wallet', price: 55, photo: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=400&q=80' },
  ],
  craft: [
    { name: 'Artisan Keychain', price: 15, photo: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=400&q=80' },
    { name: 'Handstitched Card Sleeve', price: 35, photo: 'https://images.unsplash.com/photo-1504450752153-6b5b690fbe7a?auto=format&fit=crop&w=400&q=80' },
    { name: 'Custom Leather Patch', price: 20, photo: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80' },
  ],
  heritage: [
    { name: 'Vintage Belt', price: 70, photo: 'https://images.unsplash.com/photo-1580698363969-cf13bfa84944?auto=format&fit=crop&w=400&q=80' },
    { name: 'Classic Wallet', price: 65, photo: 'https://images.unsplash.com/photo-1534349762913-961820a76fb3?auto=format&fit=crop&w=400&q=80' },
    { name: 'Heritage Satchel', price: 180, photo: 'https://images.unsplash.com/photo-1496808421086-20ccd34b9f0c?auto=format&fit=crop&w=400&q=80' },
  ],
  atelier: [
    { name: 'Bespoke Clutch', price: 220, photo: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80' },
    { name: 'Handcrafted Belt', price: 90, photo: 'https://images.unsplash.com/photo-1495121605193-b116b5b9c5d1?auto=format&fit=crop&w=400&q=80' },
    { name: 'Luxury Pouch', price: 80, photo: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=400&q=80' },
  ],
  aesthetics: [
    { name: 'Minimalist Wallet', price: 50, photo: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80' },
    { name: 'Sculpted Leather Cuff', price: 95, photo: 'https://images.unsplash.com/photo-1560841936-3f2838c5f5d6?auto=format&fit=crop&w=400&q=80' },
    { name: 'Statement Key Ring', price: 28, photo: 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&w=400&q=80' },
  ],
  home: [
    { name: 'Leather Desk Tray', price: 75, photo: 'https://images.unsplash.com/photo-1524590428260-0f5c8b2397b9?auto=format&fit=crop&w=400&q=80' },
    { name: 'Handcrafted Coasters', price: 50, photo: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=400&q=80' },
    { name: 'Signature Candle Holder', price: 65, photo: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80' },
  ]
};

/* =========================================================
   GALLERY
   ========================================================= */
function renderGallery(items, category) {
  const gallery = document.getElementById('gallery');
  if (!gallery) return;

  const normalizedCategory = String(category).trim().toLowerCase();
  gallery.innerHTML = '';
  items.forEach(item => {
    gallery.appendChild(buildProductCard(item, normalizedCategory));
  });
}

/* =========================================================
   SIZE TYPE
   ========================================================= */
function getSizeType(category) {
  if (category === 'shoes') return 'shoes';
  if (category === 'belts') return 'belts';
  if (['craft', 'heritage', 'atelier', 'aesthetics'].includes(category)) return 'couples';
  return 'none';
}

/* =========================================================
   PRODUCT CARD
   ========================================================= */
function buildProductCard(item, category) {
  const normalizedCategory = String(category).trim().toLowerCase();
  const sizeType = getSizeType(normalizedCategory);
  const inWishlist = AppState.isLiked(normalizedCategory, item.name);

  const card = document.createElement('div');
  card.className = 'item-container';
  card.dataset.itemName = item.name;
  card.dataset.itemCategory = normalizedCategory;
  card.dataset.itemPrice = item.price;

  var cardMain = document.createElement('div');
  cardMain.className = 'card-main';

  var pSlot = document.createElement('div');
  pSlot.className = 'p-slot';

  var img = document.createElement('img');
  img.src = item.photo;
  img.alt = item.name;
  img.loading = 'lazy';
  pSlot.appendChild(img);

  var favBtn = document.createElement('button');
  favBtn.type = 'button';
  favBtn.className = 'fav-btn' + (inWishlist ? ' active' : '');
  favBtn.textContent = inWishlist ? '♥' : '♡';
  pSlot.appendChild(favBtn);

  cardMain.appendChild(pSlot);

  var infoBlock = document.createElement('div');
  infoBlock.className = 'info-block';
  var title = document.createElement('h3');
  title.textContent = item.name;
  var price = document.createElement('p');
  price.textContent = '$' + item.price.toFixed(2);
  infoBlock.appendChild(title);
  infoBlock.appendChild(price);
  cardMain.appendChild(infoBlock);

  var viewOptionsBtn = document.createElement('button');
  viewOptionsBtn.type = 'button';
  viewOptionsBtn.className = 'view-options-btn';
  viewOptionsBtn.textContent = 'VIEW OPTIONS';
  cardMain.appendChild(viewOptionsBtn);

  card.appendChild(cardMain);

  var cardOptions = document.createElement('div');
  cardOptions.className = 'card-options';

  if (sizeType !== 'none') {
    var sizeGroup = document.createElement('div');
    sizeGroup.className = 'option-group';
    var sizeLabel = document.createElement('div');
    sizeLabel.className = 'option-label';
    sizeLabel.textContent = 'Select Size';
    var sizeSelect = document.createElement('select');
    sizeSelect.className = 'option-select size-select';
    var defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = 'Choose';
    sizeSelect.appendChild(defaultOption);
    var sizes = sizeType === 'shoes' ? [38,39,40,41,42,43] : ['S','M','L','XL'];
    sizes.forEach(function (s) {
      var opt = document.createElement('option');
      opt.value = s;
      opt.textContent = s;
      sizeSelect.appendChild(opt);
    });
    sizeGroup.appendChild(sizeLabel);
    sizeGroup.appendChild(sizeSelect);
    cardOptions.appendChild(sizeGroup);
  }

  var qtyGroup = document.createElement('div');
  qtyGroup.className = 'option-group';
  var qtyLabel = document.createElement('div');
  qtyLabel.className = 'option-label';
  qtyLabel.textContent = 'Quantity';
  var qtyContainer = document.createElement('div');
  qtyContainer.className = 'quantity-container';
  var decreaseBtn = document.createElement('button');
  decreaseBtn.type = 'button';
  decreaseBtn.className = 'qty-btn';
  decreaseBtn.dataset.delta = '-1';
  decreaseBtn.textContent = '−';
  var qtyValue = document.createElement('span');
  qtyValue.className = 'quantity-value';
  qtyValue.textContent = '1';
  var increaseBtn = document.createElement('button');
  increaseBtn.type = 'button';
  increaseBtn.className = 'qty-btn';
  increaseBtn.dataset.delta = '1';
  increaseBtn.textContent = '+';
  qtyContainer.appendChild(decreaseBtn);
  qtyContainer.appendChild(qtyValue);
  qtyContainer.appendChild(increaseBtn);
  qtyGroup.appendChild(qtyLabel);
  qtyGroup.appendChild(qtyContainer);
  cardOptions.appendChild(qtyGroup);

  var optionsActions = document.createElement('div');
  optionsActions.className = 'options-actions';
  var addCartBtn = document.createElement('button');
  addCartBtn.type = 'button';
  addCartBtn.className = 'option-btn add-cart-btn';
  addCartBtn.textContent = 'Add to Cart';
  var closeOptionsBtn = document.createElement('button');
  closeOptionsBtn.type = 'button';
  closeOptionsBtn.className = 'option-btn close-options-btn';
  closeOptionsBtn.textContent = 'Close';
  optionsActions.appendChild(addCartBtn);
  optionsActions.appendChild(closeOptionsBtn);
  cardOptions.appendChild(optionsActions);

  card.appendChild(cardOptions);

  return card;
}

/* =========================================================
   NO RESULTS
   ========================================================= */
function buildNoResults(query) {
  var wrapper = document.createElement('div');
  wrapper.className = 'no-items-container';

  var image = document.createElement('img');
  image.className = 'no-items-image';
  image.src = 'images/no-items.png';
  image.alt = 'No results available';
  wrapper.appendChild(image);

  var message = document.createElement('div');
  message.className = 'no-results-message';
  message.innerHTML = '<p>No results found for "<strong>' + escHtml(query) + '</strong>"</p>';
  wrapper.appendChild(message);

  var grid = document.createElement('div');
  grid.className = 'no-items-grid';

  function createNoResultCard(title, toggleId, actionIdPrefix) {
    var card = document.createElement('div');
    card.className = 'no-items-card';

    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'main-btn no-items-toggle-btn';
    toggle.id = toggleId;
    toggle.textContent = title;

    var actions = document.createElement('div');
    actions.className = 'sub-btns';
    actions.id = actionIdPrefix + 'Actions';

    var whatsapp = document.createElement('button');
    whatsapp.type = 'button';
    whatsapp.className = 'sub-btn';
    whatsapp.id = actionIdPrefix + 'WhatsAppBtn';
    whatsapp.textContent = 'WhatsApp';

    var email = document.createElement('button');
    email.type = 'button';
    email.className = 'sub-btn';
    email.id = actionIdPrefix + 'EmailBtn';
    email.textContent = 'Email';

    actions.appendChild(whatsapp);
    actions.appendChild(email);
    card.appendChild(toggle);
    card.appendChild(actions);
    return card;
  }

  grid.appendChild(createNoResultCard('Notify Me', 'notifyToggleBtn', 'notify'));
  grid.appendChild(createNoResultCard('Make My Own', 'customToggleBtn', 'custom'));
  wrapper.appendChild(grid);

  return wrapper;
}

function renderNoResults(query) {
  const gallery = document.getElementById('gallery');
  if (!gallery) return;

  gallery.innerHTML = '';
  gallery.appendChild(buildNoResults(query));

  var notifyToggle = document.getElementById('notifyToggleBtn');
  var notifyActions = document.getElementById('notifyActions');
  var customToggle = document.getElementById('customToggleBtn');
  var customActions = document.getElementById('customActions');

  notifyToggle?.addEventListener('click', function () {
    notifyActions?.classList.toggle('active');
    customActions?.classList.remove('active');
  });
  customToggle?.addEventListener('click', function () {
    customActions?.classList.toggle('active');
    notifyActions?.classList.remove('active');
  });

  document.getElementById('notifyWhatsAppBtn')?.addEventListener('click', function () { openContact('whatsapp', 'notify', query); });
  document.getElementById('notifyEmailBtn')?.addEventListener('click', function () { openContact('email', 'notify', query); });
  document.getElementById('customWhatsAppBtn')?.addEventListener('click', function () { openContact('whatsapp', 'custom', query); });
  document.getElementById('customEmailBtn')?.addEventListener('click', function () { openContact('email', 'custom', query); });
}

/* =========================================================
   SEARCH
   ========================================================= */
function performSearch() {
  const input = document.getElementById('searchInput');
  if (!input) return;

  const query = input.value.trim();
  if (!query) return;

  input.value = '';

  navigateWith(() => {
    const results = [];

    Object.keys(PRODUCTS).forEach(cat => {
      PRODUCTS[cat].forEach(item => {
        if (item.name.toLowerCase().includes(query.toLowerCase())) {
          results.push({ item, category: cat });
        }
      });
    });

    const gallery = document.getElementById('gallery');
    if (!gallery) return;

    gallery.innerHTML = '';

    if (results.length === 0) {
      renderNoResults(query);
    } else {
      results.forEach(r => {
        gallery.appendChild(buildProductCard(r.item, r.category));
      });
    }

    document.getElementById('home')?.classList.remove('active');
    document.getElementById('deep-dive')?.classList.add('active');
  }, { closeSearch: true });
}