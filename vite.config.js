import { defineConfig } from 'vite';

export default defineConfig({
  root: 'daps.shop',
  publicDir: false,
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  build: {
    target: 'es2022',
    rollupOptions: {
      external: [
        'cdn.shopify.com/shopifycloud/shop-js/modules/v2/loader.init-shop-cart-sync.en.esm.js',
        'cdn.intelligems.io/esm/6aa37a3564e3/bundle.js',
        'cdn.shopify.com/storefront/standard-actions.js',
      ],
    },
  },
});
