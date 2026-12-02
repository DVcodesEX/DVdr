import { catalog } from '../catalog.js';

const json = (data, status = 200) => Response.json(data, {
  status,
  headers: { 'Cache-Control': 'no-store' }
});

function settings(env) {
  const key = env.STRIPE_SECRET_KEY;
  const shipping = Number(env.SHIPPING_NOK);
  const finishedDispatch = env.FINISHED_DISPATCH?.trim();
  const kitDispatch = env.KIT_DISPATCH?.trim();
  if (!/^(sk|rk)_(test|live)_/.test(key ?? '') ||
      !/^\d{1,5}$/.test(env.SHIPPING_NOK ?? '') ||
      !finishedDispatch || !kitDispatch) return null;
  return { key, shipping: shipping * 100, finishedDispatch, kitDispatch };
}

function readItems(input) {
  if (!Array.isArray(input) || input.length === 0 || input.length > 50) return null;
  const unique = new Set();
  const items = [];
  for (const entry of input) {
    if (!entry || typeof entry.key !== 'string' || unique.has(entry.key) ||
        !Object.hasOwn(catalog, entry.key) || !Number.isInteger(entry.quantity) ||
        entry.quantity < 1 || entry.quantity > 99) return null;
    unique.add(entry.key);
    items.push({ ...catalog[entry.key], key:entry.key, quantity:entry.quantity });
  }
  return items;
}

async function stripe(config, path, params, requestId) {
  const headers = { Authorization: 'Bearer ' + config.key };
  if (requestId) headers['Idempotency-Key'] = requestId;
  const response = await fetch('https://api.stripe.com/v1/checkout/sessions' + path, {
    method: params ? 'POST' : 'GET',
    headers,
    body: params
  });
  if (!response.ok) {
    console.error('Stripe Checkout', response.status, response.headers.get('request-id'));
    return null;
  }
  return response.json();
}

export async function onRequestPost({ request, env }) {
  const origin = new URL(request.url).origin;
  if (request.headers.get('Origin') !== origin) return json({ error:'Ugyldig avsender.' }, 403);
  const config = settings(env);
  if (!config) return json({ error:'Nettbetaling er ikke åpnet ennå.' }, 503);

  const raw = await request.text();
  if (raw.length > 12000) return json({ error:'Handlekurven er for stor.' }, 413);
  let input;
  try { input = JSON.parse(raw); } catch { return json({ error:'Ugyldig forespørsel.' }, 400); }
  const items = readItems(input?.items);
  if (!items) return json({ error:'Handlekurven inneholder en ugyldig vare eller et ugyldig antall.' }, 400);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const dispatch = [];
  if (items.some(item => !item.kit)) dispatch.push({ label:'Ferdig heklet', estimate:config.finishedDispatch });
  if (items.some(item => item.kit)) dispatch.push({ label:'Heklepakker', estimate:config.kitDispatch });
  const quote = { items, subtotal, shipping:config.shipping, total:subtotal + config.shipping, dispatch };
  const quoteVersion = JSON.stringify(quote);
  if (input.action === 'quote') {
    return json({ ...quote, version:quoteVersion, test:config.key.includes('_test_') });
  }
  if (input.action !== 'pay' || input.version !== quoteVersion ||
      !/^[a-f0-9-]{36}$/i.test(input.requestId ?? '')) {
    return json({ error:'Bestillingen er oppdatert. Kontroller summen og prøv igjen.' }, 409);
  }

  const params = new URLSearchParams({
    mode:'payment',
    success_url:origin + '/betaling-fullfort.html?session_id={CHECKOUT_SESSION_ID}',
    cancel_url:origin + '/kasse.html?avbrutt=1',
    locale:'nb',
    'payment_method_types[0]':'card',
    'shipping_address_collection[allowed_countries][0]':'NO',
    'shipping_options[0][shipping_rate_data][type]':'fixed_amount',
    'shipping_options[0][shipping_rate_data][fixed_amount][amount]':String(config.shipping),
    'shipping_options[0][shipping_rate_data][fixed_amount][currency]':'nok',
    'shipping_options[0][shipping_rate_data][display_name]':'Frakt i Norge'
  });
  const message = dispatch.map(item => item.label + ': ' + item.estimate).join(' · ');
  params.set('custom_text[shipping_address][message]', 'Forventet utsending: ' + message);
  for (const [index, item] of items.entries()) {
    const prefix = 'line_items[' + index + ']';
    params.set(prefix + '[quantity]', String(item.quantity));
    params.set(prefix + '[price_data][currency]', 'nok');
    params.set(prefix + '[price_data][unit_amount]', String(item.price));
    params.set(prefix + '[price_data][product_data][name]', item.name + ' · ' + item.variant);
    params.set(prefix + '[price_data][product_data][metadata][variant]', item.key);
  }
  try {
    const session = await stripe(config, '', params, input.requestId);
    if (typeof session?.url === 'string' && session.url.startsWith('https://checkout.stripe.com/')) {
      return json({ url:session.url, id:session.id });
    }
  } catch {
    console.error('Checkout session could not be created');
  }
  return json({ error:'Kunne ikke åpne betalingssiden. Prøv igjen om litt.' }, 502);
}

export async function onRequestGet({ request, env }) {
  const config = settings(env);
  const id = new URL(request.url).searchParams.get('session_id');
  if (!config || !/^cs_(test|live)_[a-zA-Z0-9]+$/.test(id ?? '')) {
    return json({ error:'Bestillingen kunne ikke kontrolleres.' }, 400);
  }
  try {
    const session = await stripe(config, '/' + id);
    if (session) {
      return json({ paid:session.status === 'complete' && session.payment_status === 'paid' });
    }
  } catch {
    console.error('Checkout session could not be verified');
  }
  return json({ error:'Betalingsstatus er midlertidig utilgjengelig.' }, 502);
}
