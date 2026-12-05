// Adolf Kicks cart logic + WhatsApp checkout
const CART_KEY = 'adolfKicksCart';
const WHATSAPP_NUMBER = '26777429103'; // Botswana, no +

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
  renderCartDropdown();
}

function addToCart(productId, size, qty = 1) {
  const cart = getCart();
  const product = window.products.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId && i.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: size,
      qty: qty
    });
  }
  saveCart(cart);
  showToast(product.name + ' added to cart', 'success');
}

function removeFromCart(productId, size) {
  saveCart(getCart().filter(i => !(i.id === productId && i.size === size)));
}

function updateQty(productId, size, newQty) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId && i.size === size);
  if (!item) return;
  if (newQty < 1) { removeFromCart(productId, size); return; }
  item.qty = newQty;
  saveCart(cart);
}

function getCartTotal() {
  return getCart().reduce((sum, i) => sum + i.price * i.qty, 0);
}

function formatPrice(n) { return 'P ' + n.toFixed(2); }

function updateCartCount() {
  const count = getCart().reduce((sum, i) => sum + i.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'inline-flex' : 'none';
  });
}

function renderCartDropdown() {
  const dropdown = document.getElementById('cart-dropdown');
  if (!dropdown) return;
  const cart = getCart();

  if (cart.length === 0) {
    dropdown.innerHTML = `
      <h4>Your Cart</h4>
      <p class="cart-dropdown-empty">Your cart is empty.</p>
      <div class="cart-dropdown-actions">
        <a href="shop.html" class="btn btn-primary">Start Shopping</a>
      </div>`;
    return;
  }

  const itemsHTML = cart.map(i => `
    <div class="cart-dropdown-item">
      <img src="${i.image}" alt="${i.name}">
      <div class="cart-dropdown-item-info">
        <strong>${i.name}</strong>
        <span>Size ${i.size} x ${i.qty}</span>
      </div>
      <div style="font-weight:600;font-size:0.8rem;">${formatPrice(i.price * i.qty)}</div>
    </div>
  `).join('');

  dropdown.innerHTML = `
    <h4>Your Cart (${cart.reduce((s,i) => s + i.qty, 0)} items)</h4>
    ${itemsHTML}
    <div class="cart-dropdown-total"><span>Total</span><span>${formatPrice(getCartTotal())}</span></div>
    <div class="cart-dropdown-actions">
      <a href="cart.html" class="btn btn-primary">View Cart</a>
      <a href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" class="btn btn-outline">Order on WhatsApp</a>
    </div>`;
}

function showToast(message, type) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.className = 'toast ' + (type || '') + ' show';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2500);
}

function checkoutWhatsApp(customerName) {
  const cart = getCart();
  if (cart.length === 0) { showToast('Your cart is empty'); return; }

  let message = '*Hello Adolf Kicks*\n\nI would like to place an order:\n\n';
  cart.forEach((item, i) => {
    message += `${i + 1}. ${item.name} (Size ${item.size}) x ${item.qty} - ${formatPrice(item.price * item.qty)}\n`;
  });
  message += `\n*Total: ${formatPrice(getCartTotal())}*\n\n`;
  if (customerName) message += `Name: ${customerName}\n`;
  message += `Location: Selebi Phikwe\n\nPlease confirm availability and delivery. Thank you.`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
}

function renderCart() {
  const container = document.getElementById('cart-content');
  if (!container) return;

  const cart = getCart();
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        <h3>Your cart is empty</h3>
        <p>Add some shoes to get started.</p>
        <a href="shop.html">Browse Shop</a>
      </div>`;
    return;
  }

  const itemsHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-image"><img src="${item.image}" alt="${item.name}"></div>
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>Size ${item.size}</p>
        <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
      </div>
      <div class="cart-item-controls">
        <div class="qty-controls">
          <button class="qty-btn" onclick="handleQty(${item.id}, '${item.size}', ${item.qty - 1})">-</button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn" onclick="handleQty(${item.id}, '${item.size}', ${item.qty + 1})">+</button>
        </div>
        <button class="remove-btn" onclick="handleRemove(${item.id}, '${item.size}')">Remove</button>
      </div>
    </div>
  `).join('');

  const subtotal = getCartTotal();
  const delivery = subtotal > 0 ? 50 : 0;
  const total = subtotal + delivery;

  container.innerHTML = `
    <div class="cart-items">
      <h2 style="font-family:var(--font-heading);font-size:1.1rem;margin-bottom:1rem;">Items</h2>
      ${itemsHTML}
    </div>
    <div class="cart-summary">
      <h3>Order Summary</h3>
      <div class="summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
      <div class="summary-row"><span>Delivery (Selebi Phikwe)</span><span>${formatPrice(delivery)}</span></div>
      <div class="summary-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
      <button class="checkout-btn" onclick="promptCheckout()">Order via WhatsApp</button>
      <p class="cart-note">You will be redirected to WhatsApp to confirm your order, payment and delivery.</p>
    </div>`;
}

function handleQty(id, size, qty) {
  updateQty(id, size, qty);
  renderCart();
}
function handleRemove(id, size) {
  removeFromCart(id, size);
  renderCart();
}
function promptCheckout() {
  const name = prompt('Please enter your name (optional):') || '';
  checkoutWhatsApp(name);
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderCart();
  renderCartDropdown();
});
