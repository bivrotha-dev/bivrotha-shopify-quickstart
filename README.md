# Bivrotha storefront quickstart

A theme snippet and two theme assets that send consent-gated storefront events with the browser SDK.

## What it shows

1. **Page facts as JSON.** `snippets/bivrotha.liquid` prints the customer, product, price and currency as a JSON block; `assets/bivrotha.js` reads it, so the script has no template code in it.
2. **Consent first.** `assets/bivrotha.js` passes the store's Customer Privacy API to `init` as the consent gate: nothing is stored or sent until the visitor has agreed.
3. **Events.** `page_view` (autocapture), `identify` for a signed-in customer, `item_viewed` on a product page, and `window.bivrothaTrack` for add-to-cart handlers.
4. **A personalised section.** `snippets/for-you.liquid` and `assets/for-you.js` move the recommended products to the front; with no personalisation consent the order is unchanged.

## Install

1. Upload `assets/bivrotha.js` and `assets/for-you.js` to the theme's assets and `snippets/bivrotha.liquid` and `snippets/for-you.liquid` to its snippets.
2. Put your property's public key (`bvp_...`) in `assets/bivrotha.js`.
3. In `layout/theme.liquid`, before `</body>`, add `{% render 'bivrotha' %}`; where products are listed add `{% render 'for-you' %}`.
4. Verify the storefront domain on the property, and register the orders connector (see the quickstart page).

`test/index.html` is a stand-in for a rendered product page that CI loads in a browser against a sandbox property.
