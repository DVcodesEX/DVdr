(async () => {
  const params = new URLSearchParams(location.search);
  const title = document.getElementById('payment-title');
  const result = document.getElementById('payment-result');
  if (params.get('forhandsvisning') === '1') {
    title.textContent = 'Takk for bestillingen!';
    result.textContent = 'Forhåndsvisning av bekreftelsen. Ingen bestilling eller betaling er registrert.';
    return;
  }
  const id = params.get('session_id');
  if (!id) {
    result.textContent = 'Det mangler en betalingsreferanse.';
    return;
  }
  try {
    const response = await fetch('/api/checkout?session_id=' + encodeURIComponent(id));
    const data = await response.json();
    if (!response.ok) throw new Error();
    if (!data.paid) {
      result.textContent = 'Betalingen er ikke bekreftet ennå. Oppdater siden for å kontrollere status på nytt.';
      return;
    }
    title.textContent = 'Takk for bestillingen!';
    result.textContent = 'Betalingen er bekreftet.';
    try {
      const storageKey = 'by-tuva-checkout:' + id;
      const purchased = JSON.parse(sessionStorage.getItem(storageKey));
      if (Array.isArray(purchased)) {
        const remaining = readCart().flatMap(item => {
          const quantity = item.quantity - (purchased.find(entry => entry.key === item.key)?.quantity ?? 0);
          return quantity > 0 ? [{...item, quantity}] : [];
        });
        if (writeCart(remaining)) sessionStorage.removeItem(storageKey);
      }
    } catch { /* Browser storage must not affect the payment confirmation. */ }
  } catch {
    result.textContent = 'Vi kunne ikke kontrollere betalingen akkurat nå. Oppdater siden for å prøve igjen.';
  }
})();
