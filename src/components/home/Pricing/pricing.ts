import { alreadySeen } from "../../shared/revealMemory/revealMemory";

const initReveal = (section: HTMLElement) => {
  const targets = section.querySelectorAll<HTMLElement>(
    ".pricing-title, .pricing-subtitle, .pricing-card, .pricing-note",
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("pricing-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  targets.forEach((el) => {
    if (alreadySeen(el)) el.classList.add("pricing-visible");
    else observer.observe(el);
  });
  section.classList.add("pricing--reveal");
};

const ACTIVE_CLASS = "pricing-card--active";

const initHoverActivation = (cards: HTMLElement[]) => {
  cards.forEach((card) => {
    const button = card.querySelector(".pricing-button");
    if (!button) return;
    const on = () => card.classList.add(ACTIVE_CLASS);
    const off = () => card.classList.remove(ACTIVE_CLASS);
    button.addEventListener("pointerenter", on);
    button.addEventListener("pointerleave", off);
    button.addEventListener("focus", on);
    button.addEventListener("blur", off);
  });
};

const initScrollActivation = (cards: HTMLElement[]) => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle(ACTIVE_CLASS, entry.isIntersecting);
      });
    },
    { rootMargin: "-45% 0px -45% 0px" },
  );
  cards.forEach((card) => observer.observe(card));
};

export function initPricing() {
  const sections = document.querySelectorAll<HTMLElement>(".pricing");
  const canHover = window.matchMedia("(hover: hover)").matches;

  sections.forEach((section) => {
    const cards = [...section.querySelectorAll<HTMLElement>(".pricing-card")];
    if (canHover) initHoverActivation(cards);
    else initScrollActivation(cards);
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  sections.forEach(initReveal);
}
