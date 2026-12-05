// ===== SHOP PAGE LOGIC =====
let activeCategory = 'all';
let activeType = 'all';

function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  let filtered = window.products;
  if (activeCategory !== 'all') {
    filtered = filtered.filter(p => p.category === activeCategory || p.gender === activeCategory);
  }
  if (activeType !== 'all') {
    filtered = filtered.filter(p => p.type === activeType);
  }

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><div class="emoji">👟</div><h3>No products match your filter</h3><p>Try a different category.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <a href="product.html?id=${p.id}" class="product-image">${p.emoji}</a>
      <div class="product-info">
        <span class="product-category">${p.gender} · ${p.type}</span>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-price">${p.price.toFixed(2)}</div>
        <button class="add-to-cart" onclick="quickAdd(${p.id})">Add to Cart</button>
      </div>
    </div>
  `).join('');
}

function quickAdd(id) {
  const product = window.products.find(p => p.id === id);
  if (!product) return;
  // Default to first size
  addToCart(id, product.sizes[0], 1);
}

function setupFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const filterType = btn.dataset.filter;
      const value = btn.dataset.value;
      if (filterType === 'category') {
        activeCategory = value;
        document.querySelectorAll('[data-filter="category"]').forEach(b => b.classList.remove('active'));
      } else if (filterType === 'type') {
        activeType = value;
        document.querySelectorAll('[data-filter="type"]').forEach(b => b.classList.remove('active'));
      }
      btn.classList.add('active');
      renderProducts();
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  setupFilters();
});
