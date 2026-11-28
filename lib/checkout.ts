import { CartLine, Currency } from '../types';

export type CheckoutResult =
  | { ok: true }
  | { ok: false; message: string; notConfigured?: boolean };

const WHATSAPP_FALLBACK =
  'Pagamento ainda não ativado nesta loja — fale conosco pelo WhatsApp.';

/**
 * Cria a sessão de Checkout na API da loja e redireciona o navegador.
 * A API recebe apenas { currency, items: [{ id, qty }] } — os preços
 * são lidos no servidor a partir do catálogo.
 */
export async function startCheckout(
  currency: Currency,
  items: CartLine[]
): Promise<CheckoutResult> {
  if (!items.length) {
    return { ok: false, message: 'Seu carrinho está vazio.' };
  }

  try {
    const response = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        currency,
        items: items.map(({ id, qty }) => ({ id, qty })),
      }),
    });

    let data: { url?: string; error?: string } | null = null;
    try {
      data = (await response.json()) as { url?: string; error?: string };
    } catch {
      data = null;
    }

    if (!response.ok) {
      if (response.status === 503) {
        return { ok: false, message: WHATSAPP_FALLBACK, notConfigured: true };
      }
      if (response.status === 400) {
        return {
          ok: false,
          message:
            'Não foi possível iniciar o pagamento. Revise o carrinho e tente novamente.',
        };
      }
      return {
        ok: false,
        message:
          'Não foi possível conectar ao pagamento agora. Tente novamente em instantes.',
      };
    }

    if (!data?.url) {
      return {
        ok: false,
        message: 'Resposta inesperada do pagamento. Tente novamente.',
      };
    }

    window.location.href = data.url;
    return { ok: true };
  } catch {
    return {
      ok: false,
      message:
        'Sem conexão com o pagamento. Verifique sua internet e tente novamente.',
    };
  }
}
