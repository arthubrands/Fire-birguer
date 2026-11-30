# Fire Burger — site oficial

Site da Fire Burger (Hamburgueria Artesanal) com cardápio completo, personalização de lanches, carrinho e finalização do pedido pelo WhatsApp.

Feito com **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS 4** e **Lucide Icons**. O carrinho e os dados do cliente ficam salvos no navegador (LocalStorage).

## Como rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # versão de produção
```

Para publicar, o caminho mais simples é a Vercel: importe o repositório e clique em Deploy (nenhuma variável de ambiente é necessária).

## O que editar antes de publicar

| O quê | Onde |
|---|---|
| **Número do WhatsApp** que recebe os pedidos | `src/config/site.ts` → `WHATSAPP_NUMBER` (DDI + DDD + número, só dígitos, ex.: `5565999999999`) |
| Endereço, link do Google Maps, telefone exibido, Instagram | `src/config/site.ts` → `siteConfig` |
| Horários de funcionamento | `src/config/site.ts` → `siteConfig.hours` |
| Taxa de entrega (`null` = "a confirmar") e tempos estimados | `src/config/site.ts` → `siteConfig.delivery` |
| Formas de pagamento | `src/config/site.ts` → `siteConfig.paymentMethods` |
| Produtos, preços, descrições, fotos, selos | `src/data/menu.ts` → `products` |
| Adicionais (lanche e açaí) | `src/data/menu.ts` → `burgerAddons`, `acaiAddons` |
| Avaliações de clientes | `src/data/menu.ts` → `reviews` (a seção só aparece quando houver avaliações reais) |
| Textos da seção "Sobre" | `src/components/About.tsx` |

Todos os dados de exemplo estão marcados com o comentário `// CONFERIR`.

**Descrições a conferir com o cardápio impresso:** Bacon BBQ e Especial (marcadas com `needsReview: true`).

### Fotos

As fotos de todos os produtos foram recortadas do cardápio oficial e ficam em `public/images/`. Para trocar uma foto, substitua o arquivo com o mesmo nome (ou aponte o campo `image` do produto em `src/data/menu.ts` para um arquivo novo).

Enquanto uma foto carrega — ou se ela não existir — o site mostra uma ilustração da marca no lugar, então nada fica quebrado.

## Como funciona o pedido

1. O cliente escolhe os produtos (lanches e açaí abrem a tela de adicionais e observações).
2. No carrinho: altera quantidades, remove itens, edita observações e escolhe **entrega** ou **retirada**.
3. No checkout informa nome, telefone, endereço (se entrega), pagamento e troco (se dinheiro).
4. Ao tocar em **Finalizar pedido**, o WhatsApp da loja abre com a mensagem pronta: itens, quantidades, adicionais, observações, subtotal, taxa, total, pagamento e troco.

## Estrutura

```
src/
  app/            layout, página e estilos globais (tema Tailwind)
  config/site.ts  WhatsApp, endereço, horários, entrega, pagamentos
  data/menu.ts    cardápio e adicionais
  context/        estado do carrinho (com LocalStorage)
  lib/            cálculos de preço, formatação, mensagem do WhatsApp, horários
  components/     seções e componentes reutilizáveis
```
