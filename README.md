# HS Sofa Studio furniture store

An Angular shop with no backend. Customers build an order and send it to the shop
from their own WhatsApp or email.

## Run it

```
npm install
npm start        # http://localhost:4200
npm test
npm run build    # output in dist/furniture-store/browser
```

## Before going live

1. `src/app/core/shop.config.ts`: shop name, WhatsApp number, phone, email, address and hours.
   The phone, address and hours are repeated in `src/index.html` for search engines.
2. `src/app/core/catalogue.ts`: products, colours, sizes and details. All of these are samples.
   Add `price: 24999` to a product to show a price instead of "Price on enquiry".
3. `src/index.html`: page title and search details. The logo is `public/assets/images/logo.webp`, the tab icon `icon.png`.

The host must serve `index.html` for unknown paths, so links such as `/sofas/aangan` open directly.

## Photos

All pictures are in `public/assets/images`. A product's photo is `products/<slug>.webp`, where the slug is
the one in `src/app/core/catalogue.ts`. To change a photo, save a new one (4:3, about 1200 × 900) under the same
name. `home.webp` and `contact.webp` are the large pictures on those pages.

The current photos are stock pictures from Unsplash, free for commercial use under the
[Unsplash License](https://unsplash.com/license). Replace them with photos of the real stock.
