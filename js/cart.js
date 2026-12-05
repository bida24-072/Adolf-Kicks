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
    showToast('Your cart is empty
