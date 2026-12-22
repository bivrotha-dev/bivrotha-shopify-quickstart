// region: recommend
import { recommend } from "https://cdn.jsdelivr.net/npm/@bivrotha/sdk@0.5.0/dist/full.js";

const candidateIds = JSON.parse(document.getElementById("for-you-candidates")?.textContent ?? "[]");
const items = await recommend({ candidateIds, limit: 4 }); // [{ id, score }], [] without personalisation consent

// Move the recommended products to the front; with nothing recommended the order is the theme's own.
const list = document.getElementById("for-you");
for (const { id } of items.reverse()) {
  const card = list?.querySelector(`[data-product-id="${id}"]`);
  if (card) list.prepend(card);
}
// endregion: recommend
