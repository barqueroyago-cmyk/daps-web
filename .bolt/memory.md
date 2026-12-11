# Project memory

## Product intent & audience

- Project is the user's saved static snapshot of their live Shopify storefront, **daps.shop**, now being served as a functional site in Preview.
- Goal achieved so far: faithful restoration — display the original page correctly with its design, images, fonts, and structure intact. No redesign requested or performed.

## Brand personality & voice

- Brand identity comes entirely from the existing daps.shop assets (Typekit fonts, theme styles, homepage imagery); no new brand direction.

## Visual design & UX direction

- Visual baseline is the original Shopify homepage: theme stylesheet (`dtc.css`), Typekit fonts, original images and markup must be preserved as-is.
- Do not alter layout, typography, or content; fidelity to the live site is the standard.

## Decisions, constraints & rationale

- Serving the snapshot with a minimal Vite setup; no scaffold replaced or files deleted.
- Removed an invalid leftover XML declaration (scraper residue) on line 2 of index.html so the HTML parses.
- Excluded three third-party scripts from Vite bundling (Shopify cart-sync, Intelligems, standard-actions) because their companion chunks weren't captured in the snapshot; one import-collector script was repointed to the real CDN. These are non-visual.
- Known limitations in Preview: Shopify-hosted videos, live Judge.me reviews, cookie banner, and dynamic buy button require live services and may not render; static design/images/text/fonts load correctly.

## Open questions & assumptions

- What's the next step after faithful restoration — redesign, new sections, interactivity, or deploying?
- Assumption: user owns daps.shop content; snapshot is the single source of truth for now.
- Open: whether external/live-service features should be stubbed, mocked, or left absent in Preview.