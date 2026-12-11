// Placeholder contact details. Swap for the real ones before launch.
export const PHONE_DISPLAY = "(555) 010-0123";
export const PHONE_HREF = "tel:+15550100123";

// Placeholder Google review figures. Swap for the real numbers before launch.
export const REVIEW_RATING = "5.0";
export const REVIEW_COUNT = "120+";

export type ServiceKey = "repair" | "new" | "drainfield" | "aerobic" | "pumps" | "risers";

export const SERVICES: {
  key: ServiceKey;
  title: string;
  blurb: string;
  image: string;
  alt: string;
}[] = [
  {
    key: "repair",
    title: "Septic Repair",
    blurb: "Backups, odors, slow drains or a failed part. We track down the cause and fix it properly.",
    image: "/photos/repair.webp",
    alt: "Technician working in an excavated pit beside a septic tank",
  },
  {
    key: "new",
    title: "New Septic Systems",
    blurb: "Building a home or replacing an old system? We take it from site evaluation to final install.",
    image: "/photos/new-systems.webp",
    alt: "Excavator lowering a new concrete tank section into a backyard",
  },
  {
    key: "drainfield",
    title: "Drain Fields",
    blurb: "Soggy yard or odors outside? We repair, restore and replace failing drain fields.",
    image: "/photos/drain-field.webp",
    alt: "Open trench with gravel bed and pipe for a drain field",
  },
  {
    key: "aerobic",
    title: "Aerobic Systems",
    blurb: "Installation, repair and upkeep for aerobic treatment units and their spray systems.",
    image: "/photos/aerobic.webp",
    alt: "Sprinkler watering a green residential lawn",
  },
  {
    key: "pumps",
    title: "Pumps & Lift Stations",
    blurb: "Pump down or alarm sounding? We repair and replace pumps, floats and lift stations.",
    image: "/photos/pumps.webp",
    alt: "Pump and pipework in an outdoor access pit",
  },
  {
    key: "risers",
    title: "Risers & Lids",
    blurb: "Bring tank access up to ground level so service never means digging up the yard.",
    image: "/photos/risers-lids.webp",
    alt: "Technician servicing a septic tank through a green lid in the lawn",
  },
];

// One-page section links used by the header and footer
export const NAV = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why" },
  { label: "How It Works", href: "#how" },
  { label: "Problems", href: "#problems" },
  { label: "Estimate", href: "#estimate" },
];

// Where CS works: towns across South Carolina's Upstate. Edit this one list to change the service area.
export const SERVICE_AREA = ["Greenville", "Spartanburg", "Anderson", "Greer", "Simpsonville", "Easley", "Taylors"];

// Homepage nav for the redesign (same section ids as before, plus FAQ)
export const HOME_NAV = [
  { label: "Services", href: "#services" },
  { label: "Warning signs", href: "#problems" },
  { label: "How it works", href: "#how" },
  { label: "Why us", href: "#why" },
  { label: "FAQ", href: "#faq" },
];
