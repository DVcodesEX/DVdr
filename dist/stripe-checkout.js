(() => {
  const params = new URLSearchParams(location.search);
  const demo = params.get('forhandsvisning') === '1';
  const byId = id => document.getElementById(id);
  const button = byId('checkout-pay');
  const status = byId('checkout-status');
  const money = amount => new Intl.NumberFormat('nb-NO', {
    style:'currency', currency:'NOK', maximumFractionDigits:2, minimumFractionDigits:0
  }).format(amount / 100);
  const cart = demo ? [{key:'drape:mini:sort:ferdig', quantity:1},
    {key:'drape-lommebok:stor:krem:ferdig', quantity:1}] :
    readCart().map(({key, quantity}) => ({key, quantity}));
  let quote;
  let requestId;
  let requestVersion;

  byId('checkout-demo').hidden = !demo;
  byId('checkout-cancelled').hidden = !params.has('avbrutt');
  if (!cart.length) {
    byId('checkout-empty').hidden = false;
    return;
  }

  async function api(action, fields = {}) {
    const response = await fetch('/api/checkout', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({action, items:cart, ...fields})
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !Object.keys(result).length) {
      throw new Error(result.error || 'Kunne ikke åpne nettbetalingen akkurat nå.');
    }
    return result;
  }

  async function loadQuote() {
    button.disabled = true;
    status.textContent = 'Henter totalpris …';
    try {
      quote = demo ? {
        items:cart.map(({key, quantity}) => {
          const [id, size, color] = key.split(':');
          const model = [...drapeModels, ...drapeAccessories].find(item => item.id === id);
          const colorName = drapeColors.find(item => item.id === color).name;
          return {key, quantity, name:model.name, price:drapeAmount(model,size) * 100,
            variant:[model.photo ? '' : 'Mini', colorName].filter(Boolean).join(' · ')};
        }),
        shipping:7900,
        dispatch:[{label:'Ferdig heklet', estimate:'3–7 virkedager'}]
      } : await api('quote');
      quote.subtotal ??= quote.items.reduce((sum,item) => sum + item.price * item.quantity, 0);
      quote.total ??= quote.subtotal + quote.shipping;
      const list = byId('order-items');
      list.replaceChildren();
      for (const item of quote.items) {
        const [id, size, color] = item.key.split(':');
        const model = [...drapeModels, ...drapeAccessories].find(entry => entry.id === id);
        const row = document.createElement('li');
        row.className = 'order-item';
        const image = document.createElement('img');
        image.src = drapeImage(model, color, 'forfra', size);
        image.alt = '';
        const details = document.createElement('div');
        const name = document.createElement('strong');
        name.textContent = item.name;
        const variant = document.createElement('span');
        variant.textContent = item.variant + ' · ' + item.quantity + ' stk.';
        details.append(name, variant);
        const price = document.createElement('strong');
        price.className = 'line-total';
        price.textContent = money(item.price * item.quantity);
        row.append(image, details, price);
        list.append(row);
      }
      byId('checkout-subtotal').textContent = money(quote.subtotal);
      byId('checkout-shipping').textContent = money(quote.shipping);
      byId('checkout-total').textContent = money(quote.total);
      const estimates = quote.dispatch.map(item => item.label + ': ' + item.estimate).join(' · ');
      byId('checkout-dispatch').textContent = 'Forventet utsending · ' + estimates;
      if (quote.dispatch.length > 1) {
        byId('checkout-dispatch').append(' Hele ordren sendes samlet når alt er klart.');
      }
      byId('checkout-test').hidden = !quote.test;
      byId('checkout-summary').hidden = false;
      button.disabled = false;
      status.textContent = '';
    } catch (error) {
      status.textContent = error.message === 'Failed to fetch' ?
        'Kunne ikke hente totalprisen. Last inn siden på nytt for å prøve igjen.' : error.message;
    }
  }

  button.addEventListener('click', async () => {
    button.disabled = true;
    if (demo) {
      location.assign('betaling-eksempel.html');
      return;
    }
    status.textContent = 'Åpner Stripe …';
    try {
      if (quote.version !== requestVersion) {
        requestId = crypto.randomUUID();
        requestVersion = quote.version;
      }
      const session = await api('pay', {requestId, version:quote.version});
      try { sessionStorage.setItem('by-tuva-checkout:' + session.id, JSON.stringify(cart)); }
      catch { /* Payment can proceed when browser storage is unavailable. */ }
      location.assign(session.url);
    } catch (error) {
      await loadQuote();
      status.textContent = error.message === 'Failed to fetch' ?
        'Kunne ikke åpne betalingssiden. Prøv igjen.' : error.message;
    }
  });

  loadQuote();
})();
