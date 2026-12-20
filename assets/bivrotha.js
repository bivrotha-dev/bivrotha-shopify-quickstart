import { identify, init, track } from "https://cdn.jsdelivr.net/npm/@bivrotha/sdk@0.4.1/dist/full.js";

const page = JSON.parse(document.getElementById("bivrotha-page")?.textContent ?? "{}");

// region: gate
// The store's own Customer Privacy API decides: nothing is sent until the visitor has agreed.
// (A CMP adapter from @bivrotha/sdk/consent works the same way.)
const allowed = (purpose) =>
  window.Shopify?.customerPrivacy?.[
    purpose === "analytics" ? "analyticsProcessingAllowed" : "preferencesProcessingAllowed"
  ]?.();
const gate = {
  status: (purpose) => (allowed(purpose) ? "granted" : "unknown"),
  subscribe(fn) {
    document.addEventListener("visitorConsentCollected", fn);
    return () => document.removeEventListener("visitorConsentCollected", fn);
  },
};
// endregion: gate

// region: events
init({ propertyKey: "bvp_...", consent: gate, autocapture: { pageView: true } });
if (page.customerId) identify({ accountId: String(page.customerId) });
if (page.productId) {
  track("item_viewed", {
    item_id: String(page.productId),
    price: page.price,
    currency: page.currency,
    category: page.category,
  });
}
window.bivrothaTrack = track; // for add-to-cart handlers in your theme
// endregion: events
