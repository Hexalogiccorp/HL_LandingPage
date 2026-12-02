const initScrollState = (navbar: HTMLElement) => {
  const update = () => navbar.classList.toggle("navbar--scrolled", window.scrollY > 0);
  window.addEventListener("scroll", update, { passive: true });
  update();
};

const initScrollMemory = () => {
  window.addEventListener("pagehide", () => {
    try {
      sessionStorage.setItem("navbar-scroll", String(window.scrollY));
    } catch {}
  });
};

const initMobileMenu = (navbar: HTMLElement) => {
  const burger = document.getElementById("navbar-burger");
  const menu = document.getElementById("navbar-mobile");
  if (!burger || !menu) return;

  const setOpen = (open: boolean) => {
    menu.classList.toggle("navbar-mobile--open", open);
    navbar.classList.toggle("navbar--menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    const label = open ? burger.dataset.labelClose : burger.dataset.labelOpen;
    if (label) burger.setAttribute("aria-label", label);
    document.body.style.overflow = open ? "hidden" : "";
  };

  const isOpen = () => menu.classList.contains("navbar-mobile--open");

  burger.addEventListener("click", () => setOpen(!isOpen()));

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("click", (event) => {
    if (isOpen() && !(event.target as Element).closest?.(".navbar")) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) setOpen(false);
  });

  window.matchMedia("(min-width: 951px)").addEventListener("change", (event) => {
    if (event.matches) setOpen(false);
  });
};

const initLanguage = () => {
  const button = document.getElementById("navbar-lang-button");
  const dropdown = document.getElementById("navbar-lang-dropdown");

  const setDropdownOpen = (open: boolean) => {
    dropdown?.classList.toggle("navbar-lang-dropdown--open", open);
    button?.setAttribute("aria-expanded", String(open));
  };

  button?.addEventListener("click", (event) => {
    event.stopPropagation();
    setDropdownOpen(!dropdown?.classList.contains("navbar-lang-dropdown--open"));
  });

  document.addEventListener("click", (event) => {
    if (!(event.target as Element).closest?.(".navbar-lang")) setDropdownOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setDropdownOpen(false);
  });
};

export function initNavBar() {
  const navbar = document.querySelector<HTMLElement>(".navbar");
  if (!navbar) return;

  initScrollState(navbar);
  initScrollMemory();
  initMobileMenu(navbar);
  initLanguage();
}
