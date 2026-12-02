(() => {
  const sessionKey = 'handde-drop-intro-v1';

  function renderSignup(container) {
    if (shopContact.newsletterUrl) {
      const link = document.createElement('a');
      link.className = 'newsletter-action';
      link.href = shopContact.newsletterUrl;
      link.textContent = 'Meld meg på';
      container.append(link);
      return;
    }

    const note = document.createElement('p');
    note.className = 'newsletter-note';
    note.textContent = 'Påmelding åpner snart.';
    container.append(note);
  }

  document.querySelectorAll('[data-newsletter-signup]').forEach(renderSignup);
  if (!shopContact.newsletterUrl || location.hash || typeof HTMLDialogElement === 'undefined') return;
  try {
    if (sessionStorage.getItem(sessionKey)) return;
  } catch {
    // The signup section remains usable when browser storage is disabled.
    return;
  }

  const dialog = document.createElement('dialog');
  dialog.className = 'launch-dialog';
  dialog.setAttribute('aria-labelledby', 'launch-title');
  dialog.innerHTML = '<div class="launch-layout"><img class="launch-photo" src="drape-bilder/par-veske.webp" alt=""><div class="launch-content"><form method="dialog"><button class="launch-close" autofocus>Lukk</button></form><p class="newsletter-label">Nyhetsbrev fra By Tuva</p><h2 id="launch-title">Klar for Drop by Tuva?</h2><p>Meld deg på for å få beskjed når kolleksjonen slippes.</p><div data-launch-signup></div></div></div>';
  renderSignup(dialog.querySelector('[data-launch-signup]'));
  document.body.append(dialog);
  window.setTimeout(() => {
    if (document.querySelector('dialog[open]') || location.hash) return;
    dialog.showModal();
    try { sessionStorage.setItem(sessionKey, '1'); } catch { /* The dialog is already visible. */ }
  }, 850);
})();
