// Shop page rendering + filters
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  function render() {
    const catBtn = document.querySelector('[data-filter="category"].active');
    const typeBtn = document.querySelector('[data-filter="type"].active');
    const activeCat = catBtn ? catBtn.dataset.value : 'all';
    const activeType = typeBtn ? typeBtn.dataset.value : 'all';

    let list = window.products;
    if (activeCat !== 'all') list = list.filter(p => p.category === activeCat || p.gender === activeCat);
    if (activeType !== 'all') list = list.filter(p => p.type === activeType);

    if (!list.length) {
      grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1;"><h3>No products match</h3><p>Try a different filter.</p></div>';
      return;
    }

    grid.innerHTML = list.map(p => `
      <div class="product-card">
        <a href="product.html?id=${p.id}" class="product-image">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
        </a>
        <div class="product-info">
          <span class="product-category">${p.gender} · ${p.type}</span>
          <h3 class="product-name">${p.name}</h3>
          <div class="product-price">${p.price.toFixed(2)}</div>
          <button class="add-to-cart" onclick="addToCart(${p.id}, ${p.sizes[0]}, 1)">Add to Cart</button>
        </div>
      </div>
    `).join('');
  }

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.filter;
      document.querySelectorAll(`[data-filter="${type}"]`).forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render();
    });
  });

  // URL pre-filter
  const params = new URLSearchParams(location.search);
  const f = params.get('filter');
  const t = params.get('type');
  if (f) document.querySelector(`[data-filter="category"][data-value="${f}"]`)?.click();
  else if (t) document.querySelector(`[data-filter="type"][data-value="${t}"]`)?.click();
  else render();
});
