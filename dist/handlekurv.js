const shopCartKey = 'handde-cart-v1';

function readCart() {
  try {
    const data = JSON.parse(localStorage.getItem(shopCartKey));
    return Array.isArray(data) ? data.filter(item => item && typeof item.name === 'string' && Number.isSafeInteger(item.quantity) && item.quantity > 0)
      .map(item => ({...item, name:item.name.replace(/^Drape\b/, 'Drop')})) : [];
  } catch {
    return [];
  }
}

function writeCart(items) {
  try {
    localStorage.setItem(shopCartKey, JSON.stringify(items));
    updateCartCount(items);
    return true;
  } catch {
    return false;
  }
}

function addToCart(variant) {
  const items = readCart();
  const existing = items.find(item => item.key === variant.key);
  if (existing) existing.quantity++;
  else items.push({...variant, quantity:1});
  return writeCart(items);
}

function updateCartCount(items = readCart()) {
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  for (const badge of document.querySelectorAll('[data-cart-count]')) {
    badge.hidden = count === 0;
    badge.textContent = count;
    badge.closest('a').setAttribute('aria-label', 'Handlekurv, ' + count + (count === 1 ? ' vare' : ' varer'));
  }
}

updateCartCount();
window.addEventListener('pageshow', () => updateCartCount());
window.addEventListener('storage', event => {
  if (event.key === shopCartKey || event.key === null) updateCartCount();
});
