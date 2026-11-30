import { alreadySeen } from "../../shared/revealMemory/revealMemory";

export function initTestimonial() {
  const section = document.querySelector<HTMLElement>(".tst");
  if (!section) return;

  const arrows = section.querySelectorAll<HTMLButtonElement>(".tst-arrow");
  const photos = section.querySelectorAll<HTMLElement>(".tst-photo-image");
  const quotes = section.querySelectorAll<HTMLElement>(".tst-quote");
  const authors = section.querySelectorAll<HTMLElement>(".tst-author-item");
  const captions = section.querySelectorAll<HTMLElement>(".tst-caption");
  const total = quotes.length;
  let current = 0;

  function goTo(target: number) {
    const index = (target + total) % total;
    current = index;
    section!.classList.toggle("tst--alliance", photos[index]?.dataset.alliance === "true");
    [photos, quotes, authors, captions].forEach((group) =>
      group.forEach((el, i) => {
        const active = i === index;
        el.classList.toggle("tst-active", active);
        if (el.hasAttribute("aria-hidden")) el.setAttribute("aria-hidden", String(!active));
      })
    );
    authors.forEach((el, i) => {
      const link = el.querySelector(".tst-project-link");
      if (i === index) link?.removeAttribute("tabindex");
      else link?.setAttribute("tabindex", "-1");
    });
  }

  arrows.forEach((arrow) =>
    arrow.addEventListener("click", () => goTo(current + Number(arrow.dataset.step)))
  );

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const targets = section.querySelectorAll<HTMLElement>(
    ".tst-title, .tst-subtitle, .tst-photo, .tst-content"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("tst-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -5% 0px" }
  );
  targets.forEach((el) => {
    if (alreadySeen(el)) el.classList.add("tst-visible");
    else observer.observe(el);
  });
  section.classList.add("tst--reveal");
}
