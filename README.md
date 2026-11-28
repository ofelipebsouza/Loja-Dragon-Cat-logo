# Loja Dragon

Loja de acessórios eletrônicos com visual dark inspirado na Apple. Catálogo, página de produto, carrinho persistente e checkout via Stripe.

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS via CDN (`index.html`)
- `lucide-react` para ícones
- API serverless em `api/checkout.ts` (Stripe Checkout via REST, sem SDK)

## Como rodar

Pré-requisitos: Node.js 18+.

```bash
npm install
npm run dev
```

O app abre em `http://localhost:3000`.

> O `npm run dev` serve apenas o front-end. Para testar o checkout localmente, rode com a CLI da Vercel (`vercel dev`), que também executa a função `api/checkout.ts`. Em produção, basta publicar na Vercel.

## Variáveis de ambiente

Copie `.env.example` para `.env.local` (dev) ou configure em **Vercel → Settings → Environment Variables**.

| Variável | Obrigatória | Descrição |
| --- | --- | --- |
| `STRIPE_SECRET_KEY` | Sim, para checkout | Chave secreta da Stripe. Use uma chave de **teste** (`sk_test_...`). |
| `STRIPE_ALLOW_LIVE` | Não | Defina como `1` apenas quando a venda real for aprovada e a chave for `sk_live_...`. Sem isso, chaves live são bloqueadas por segurança. |

Nunca commite chaves reais. A API só aceita `{ currency, items: [{ id, qty }] }`; os preços são lidos do catálogo no servidor.

## Testar o pagamento

1. Configure `STRIPE_SECRET_KEY` com uma chave de teste.
2. Adicione produtos ao carrinho e clique em **Finalizar compra com Stripe**.
3. No checkout da Stripe, use o cartão de teste:

```
Número: 4242 4242 4242 4242
Validade: qualquer data futura (ex.: 12/34)
CVC: qualquer 3 dígitos
CEP: qualquer valor válido do país escolhido
```

Ao concluir, você volta para `/?checkout=sucesso`; ao cancelar, para `/?checkout=cancelado`.

## Build e verificação de tipos

```bash
npm run build
npx tsc --noEmit
```

## Estrutura

- `App.tsx` — roteamento por hash (`#/`, `#/produto/:id`, `#/carrinho`) e banner de retorno do checkout.
- `lib/store.tsx` — contexto de carrinho e moeda (BRL/USD), persistência em `localStorage` e `formatPrice`.
- `lib/checkout.ts` — chamada a `POST /api/checkout` e tratamento dos erros.
- `components/` — catálogo, produto, carrinho (drawer e página), header, footer.
- `public/products/` — imagens SVG locais do catálogo.

## Aviso

**Modo de demonstração:** os valores do catálogo são ilustrativos até a confirmação oficial. Nada é cobrado sem uma chave Stripe configurada.
