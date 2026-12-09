# Volt Electronics – Salla (Twilight) theme

Same brand tokens, fonts and motion layer as the Shopify / WooCommerce / Zid versions.

## What was checked against the official Salla docs (docs.salla.dev)
- `twilight.json` uses the documented keys (`name`/`description` as {ar,en}, `repository`, `author_email`, `support_url`, `features`, `settings`, `components`).
- Product page follows the documented single-product pattern: `product.images` slider, `is_on_sale` / `sale_price` / `regular_price`, `<salla-product-options>`, `<salla-quantity-input>`, `<salla-add-product-button>` and the `product:single.form.end` hook.
- Template hooks (`head:start`, `body:end`, `cart:items.start`...) are the documented ones.

## Not verified (no Salla CLI here)
1. Run `salla theme preview` and fix any Twig error before publishing.
2. `features` is left empty on purpose: the `component-*` features need matching home-component views that this starter does not ship.
3. Pages Salla expects but this starter does not include: customer/, orders/, blog/, brands/, thank-you, loyalty, wishlist.
4. Footer social links, WhatsApp number and payment badges come from theme settings (`social_*`, `whatsapp_number`, `pay_*`). Badges are display-only: enable each payment method in your Salla store settings.
5. No custom cart drawer; the native `<salla-cart>` is used.
