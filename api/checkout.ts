// Vercel Serverless Function: cria uma Stripe Checkout Session (modo teste por padrão).
// Sem SDK: usa a REST API da Stripe via fetch. A chave vem SÓ de variável de ambiente.
// Preços são lidos do catálogo no servidor; o cliente envia apenas {id, qty}.
import { PRODUCTS } from '../constants';

const ALLOWED_COUNTRIES = ['BR', 'US', 'PT'];
const MAX_QTY = 10;

function json(res: any, status: number, body: unknown) {
  res.status(status).setHeader('Content-Type', 'application/json').send(JSON.stringify(body));
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return json(res, 405, { error: 'method_not_allowed' });

  const key = process.env.STRIPE_SECRET_KEY || '';
  if (!key) return json(res, 503, { error: 'checkout_not_configured' });
  // Trava de segurança: só aceita chave de TESTE, a menos que liberado explicitamente.
  if (key.startsWith('sk_live_') && process.env.STRIPE_ALLOW_LIVE !== '1') {
    return json(res, 503, { error: 'live_mode_blocked' });
  }

  let body: any = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const currency: 'BRL' | 'USD' = body?.currency === 'BRL' ? 'BRL' : 'USD';
  const items: { id: number; qty: number }[] = Array.isArray(body?.items) ? body.items : [];
  if (!items.length || items.length > 30) return json(res, 400, { error: 'empty_cart' });

  const params = new URLSearchParams();
  params.set('mode', 'payment');
  let i = 0;
  for (const it of items) {
    const p = PRODUCTS.find((x) => x.id === Number(it.id));
    const qty = Math.min(MAX_QTY, Math.max(1, Math.floor(Number(it.qty) || 0)));
    if (!p || !qty) return json(res, 400, { error: 'invalid_item' });
    const amount = Math.round((currency === 'BRL' ? p.priceBRL : p.priceUSD) * 100);
    params.set(`line_items[${i}][quantity]`, String(qty));
    params.set(`line_items[${i}][price_data][currency]`, currency.toLowerCase());
    params.set(`line_items[${i}][price_data][unit_amount]`, String(amount));
    params.set(`line_items[${i}][price_data][product_data][name]`, p.title);
    params.set(`line_items[${i}][price_data][product_data][description]`, p.description.slice(0, 250));
    i++;
  }
  ALLOWED_COUNTRIES.forEach((c, n) => params.set(`shipping_address_collection[allowed_countries][${n}]`, c));
  params.set('billing_address_collection', 'auto');
  params.set('locale', currency === 'BRL' ? 'pt-BR' : 'auto');
  params.set('metadata[store]', 'loja-dragon');

  const origin = (req.headers?.origin as string) || `https://${req.headers?.host}`;
  params.set('success_url', `${origin}/?checkout=sucesso`);
  params.set('cancel_url', `${origin}/?checkout=cancelado`);

  try {
    const r = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
    });
    const data: any = await r.json();
    if (!r.ok || !data.url) return json(res, 502, { error: 'stripe_error', message: data?.error?.message || 'unknown' });
    return json(res, 200, { url: data.url });
  } catch {
    return json(res, 502, { error: 'stripe_unreachable' });
  }
}
