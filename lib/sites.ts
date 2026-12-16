export type SiteId = "restaurant";
export const sites = {
  restaurant: { brand: "Anar Kitchen", kind: "Restaurant", agent: "Table assistant", catalogueTitle: "Menu",
    ask: ["Which dishes have no milk?", "Book a table for 8", "I did not like the food", "Are you open on Monday?"] },
};
export const isSite = (s: unknown): s is SiteId => typeof s === "string" && Object.hasOwn(sites, s);
