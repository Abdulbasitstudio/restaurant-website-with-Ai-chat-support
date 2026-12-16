import { dishes } from "./details-source.ts";
import { infoText } from "./info.ts";
import type { SiteId } from "./sites.ts";

export * from "./details-source.ts";

export function catalogue(site: SiteId): string {
  const items = dishes.map(d => `## ${d.name} (${d.course})\n€${d.price.toFixed(2)}. ${d.text} ${d.veg ? "Vegetarian." : "Contains meat."} Listed allergens: ${d.allergens.join(", ") || "none"}.`).join("\n\n");
  return `${items}\n\n${infoText(site, dishes.map(x => x.name))}`;
}
