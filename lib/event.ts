// Central config for the flagship event. Update here and every page picks it up.

export interface TicketTier {
  id: string;
  name: string;
  price: number;
  perks: string[];
  badge?: string;
}

export const EVENT = {
  id: "wknd-dec26",
  title: "A WKND EXPERIENCE",
  brand: "+234WKND",
  date: "DEC 26, 2026",
  dateISO: "2026-12-26T20:00:00+01:00",
  doorsOpen: "Doors open 8:00 PM WAT",
  location: "Undisclosed Location, Lagos",
  description:
    "A WKND Experience is the definitive December takeover — music, culture, and an energy that runs from golden hour to after dark. Location revealed 24 hours before the party.",
  image: "/images/img-02.jpg",
  capacity: "Limited Spots",
  tag: "Hot Event",
};

export const TICKET_TIERS: TicketTier[] = [
  {
    id: "regular",
    name: "Regular",
    price: 15000,
    perks: ["General entry", "Access to main floor", "Location reveal"],
  },
  {
    id: "vip",
    name: "VIP",
    price: 40000,
    badge: "Most Popular",
    perks: [
      "Priority entry (no queue)",
      "VIP elevated deck",
      "Welcome drink on arrival",
      "Dedicated VIP bar",
    ],
  },
  {
    id: "table",
    name: "Table of 10",
    price: 350000,
    badge: "Ultimate",
    perks: [
      "Reserved table for 10 guests",
      "2 premium bottles included",
      "Personal host all night",
      "Best view of the stage",
    ],
  },
];

export const SERVICE_FEE_RATE = 0.05; // 5%

export const getTier = (tierId: string): TicketTier =>
  TICKET_TIERS.find((t) => t.id === tierId) ?? TICKET_TIERS[0];

export function calculateTotals(items: { tierId: string; quantity: number }[]) {
  const subtotal = items.reduce(
    (sum, item) => sum + getTier(item.tierId).price * item.quantity,
    0,
  );
  const serviceFee = Math.round(subtotal * SERVICE_FEE_RATE);
  return { subtotal, serviceFee, total: subtotal + serviceFee };
}
