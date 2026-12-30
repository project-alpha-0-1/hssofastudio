# ComfortCraft furniture store

An Angular shop with 3D products and no backend. Customers build an order and send it to the shop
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
   The current values are placeholders, so orders will not reach anyone until they are changed.
2. `src/app/core/catalogue.ts`: products, colours, sizes and details. All of these are samples.
   Add `price: 24999` to a product to show a price instead of "Price on enquiry".
3. `src/index.html` and `public/favicon.svg`: page title and icon.

The host must serve `index.html` for unknown paths, so links such as `/sofas/aangan` open directly.

## How the 3D works

- `src/app/three/models.ts` builds every piece in code, so there are no model files or photos.
- A product's `spec` in the catalogue sets its shape, for example `seats`, `arm` or `chaise` on a sofa.
- `src/app/three/engine.ts` has one WebGL renderer that draws into every picture on the page.
  It stops when nothing is moving.
