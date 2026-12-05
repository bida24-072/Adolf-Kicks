// ===== ADOLF KICKS CART LOGIC =====
const CART_KEY = 'adolfKicksCart';
const WHATSAPP_NUMBER = '26777429103'; // Botswana number, no +

// Get cart from localStorage
function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

// Save cart
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

// Add item to cart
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
      emoji: product.emoji,
      size: size,
      qty: qty
    });
  }
  saveCart(cart);
  showToast(`${product.name} added to cart ✓`, 'success');
}

// Remove item
function removeFromCart(productId, size) {
  const cart = getCart().filter(i => !(i.id === productId && i.size === size));
  saveCart(cart);
}

// Update quantity
function updateQty(productId, size, newQty) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId && i.size === size);
  if (!item) return;
  if (newQty < 1) {
    removeFromCart(productId, size);
    return;
  }
  item.qty = newQty;
  saveCart(cart);
}

// Total
function getCartTotal() {
  return getCart().reduce((sum, i) => sum + i.price * i.qty, 0);
}

// Update cart badge
function updateCartCount() {
  const count = getCart().reduce((sum, i) => sum + i.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

// Format price
function formatPrice(n) {
  return 'P ' + n.toFixed(2);
}

// Toast notification
function showToast(message, type = '') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.className = 'toast ' + type + ' show';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

// ===== WHATSAPP CHECKOUT =====
function checkoutWhatsApp(customerName = '') {
  const cart = getCart();
  if (cart.length === 0) {
    showToast('Your cart is empty!', '');
    return;
  }

  let message = `*Hello Adolf Kicks* 👋\n\nI'd like to place an order:\n\n`;
  cart.forEach((item, i) => {
    message += `${i + 1}. ${item.name} (Size ${item.size}) x ${item.qty} — ${formatPrice(item.price * item.qty)}\n`;
  });
  message += `\n*Total: ${formatPrice(getCartTotal())}*\n\n`;
  if (customerName) message += `Name: ${customerName}\n`;
  message += `Location: Selebi Phikwe\n`;
  message += `\nPlease confirm availability and delivery. Thank you!`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}

// Render cart page
function renderCart() {
  const container = document.getElementById('cart-content');
  if (!container) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <div class="emoji">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Add some kicks to get started!</p>
        <a href="shop.html">Browse Shop →</a>
      </div>`;
    return;
  }

  const itemsHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-image">${item.emoji}</div>
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>Size ${item.size}</p>
        <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
      </div>
      <div class="cart-item-controls">
        <div class="qty-controls">
          <button class="qty-btn" onclick="handleQty(${item.id}, '${item.size}', ${item.qty - 1})">−</button>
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
      <h2 style="font-family:var(--font-heading);margin-bottom:1rem;">Your Cart</h2>
      ${itemsHTML}
    </div>
    <div class="cart-summary">
      <h3>Order Summary</h3>
      <div class="summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
      <div class="summary-row"><span>Delivery (Selebi Phikwe)</span><span>${formatPrice(delivery)}</span></div>
      <div class="summary-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
      <button class="checkout-btn" onclick="promptCheckout()">
        <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
        Order via WhatsApp
      </button>
      <p style="text-align:center;font-size:0.8rem;color:var(--gray);margin-top:0.75rem;">
        You'll be redirected to WhatsApp to confirm your order.
      </p>
    </div>
  `;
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
  const name = prompt("Please enter your name (optional):") || "";
  checkoutWhatsApp(name);
}

// Init on page load
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderCart();
});
