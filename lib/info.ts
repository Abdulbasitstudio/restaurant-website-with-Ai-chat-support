// Page details for this business. The pages show this and the assistant reads it.
import { dishes } from "./details-source.ts";
import type { SiteId } from "./sites.ts";

type Rows = [string, string][];

export function itemDetails(name: string): Rows {
  return dishExtra[name] ?? [];
}

const dish = (serves: string, spice: string, goesWith: string): Rows => [["Serves", serves], ["Spice", spice], ["Goes well with", goesWith]];
const dishExtra: Record<string, Rows> = {
  "Chana chaat": dish("1", "Mild", "Chicken tikka"),
  "Vegetable samosas": dish("1 to 2", "Medium", "Chana chaat"),
  "Chicken tikka": dish("1", "Medium, mild on request", "Butter naan"),
  "Lamb seekh kebab": dish("1", "Hot, mild on request", "Butter naan"),
  "Chicken karahi": dish("2", "Hot, mild on request", "Butter naan"),
  "Tadka daal": dish("1 to 2", "Mild", "Butter naan"),
  "Lamb biryani": dish("1", "Medium", "Chana chaat"),
  "Butter naan": dish("1", "Not spicy", "Chicken karahi"),
  "Kheer": dish("1", "Sweet", "Any main dish"),
};

export const info: Record<SiteId, { nav: [string, string][]; about: string; facts: [string, string][]; faq: [string, string][]; contact: [string, string][] }> = {
  restaurant: {
    nav: [["menu", "Menu"], ["book", "Free seats"], ["visit", "Visit"], ["faq", "Questions"]],
    about: "Anar Kitchen serves Pakistani food made to order: meat from the charcoal grill, slow-cooked pots and naan from the tandoor. Anar means pomegranate.",
    facts: [[`${dishes.length}`, "dishes"], [`${dishes.filter(d => d.veg).length}`, "vegetarian"], ["Halal", "all meat"], ["Up to 8", "bookable in the chat"]],
    faq: [["Can I book a table online?", "Yes. Ask the table assistant for a date, time and number of guests, for up to 8 people."],
      ["Do you have vegetarian food?", "Yes. Vegetarian dishes are marked on the menu."],
      ["Can dishes be made mild?", "Karahi, tikka and kebab can be made mild on request."],
      ["How can I pay?", "Cash, EC card and credit cards are accepted."]],
    contact: [["Bookings", "table@anarkitchen.example"], ["Feedback", "feedback@anarkitchen.example"], ["Hours", "Tuesday to Sunday, closed Monday"]],
  },
};

export function infoText(site: SiteId, names: string[]): string {
  const { about, faq, contact } = info[site];
  return [`## About us\n${about}`, `## Contact\n${contact.map(([k, v]) => `${k}: ${v}.`).join(" ")}`,
    ...faq.map(([q, a]) => `## ${q}\n${a}`),
    ...names.map(n => `## ${n}: details\n${itemDetails(n).map(([k, v]) => `${k}: ${v}.`).join(" ")}`)].join("\n\n");
}
