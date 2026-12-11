import type { ServiceKey } from "./site";
import { smoothScrollTo } from "./smoothScroll";

/** Jump to the estimate form with this service preselected (same event the old Services card fired). */
export function requestEstimate(service: ServiceKey | "") {
  window.dispatchEvent(new CustomEvent("cs:estimate", { detail: service }));
  smoothScrollTo("#estimate");
}
