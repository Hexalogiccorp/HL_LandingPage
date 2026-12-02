import { alreadySeen } from "../../shared/revealMemory/revealMemory";

const initTabs = (section: HTMLElement) => {
  const tabList = section.querySelector<HTMLElement>(".services-tabs");
  const tabs = [...section.querySelectorAll<HTMLButtonElement>(".services-tab")];
  const panels = [...section.querySelectorAll<HTMLElement>(".services-panel")];

  const centerTab = (tab: HTMLElement) => {
    if (!tabList || tabList.scrollWidth <= tabList.clientWidth) return;
    tabList.scrollTo({
      left: tab.offsetLeft - (tabList.clientWidth - tab.offsetWidth) / 2,
      behavior: "smooth",
    });
  };

  const select = (index: number) => {
    tabs.forEach((tab, i) => {
      const isActive = i === index;
      tab.classList.toggle("services-tab--active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
    });
    panels.forEach((panel, i) => {
      const isActive = i === index;
      panel.classList.toggle("services-panel--active", isActive);
      panel.setAttribute("aria-hidden", String(!isActive));
    });
    centerTab(tabs[index]);
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(i));

    tab.addEventListener("keydown", (event) => {
      const step = ["ArrowDown", "ArrowRight"].includes(event.key)
        ? 1
        : ["ArrowUp", "ArrowLeft"].includes(event.key)
          ? -1
          : 0;
      if (!step) return;
      event.preventDefault();
      const next = (i + step + tabs.length) % tabs.length;
      select(next);
      tabs[next].focus();
    });
  });
};

const REVEAL_DURATION = 3000;

const REVEAL_GROUPS = [
  { selector: ".services-header", className: "services--header-in" },
  { selector: ".services-panels", className: "services--panels-in" },
  { selector: ".services-tabs", className: "services--tabs-in" },
];

const initReveal = (section: HTMLElement) => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const pending = REVEAL_GROUPS.flatMap((group) => {
    const target = section.querySelector(group.selector);
    if (!target || alreadySeen(target)) {
      section.classList.add(group.className);
      return [];
    }
    return [{ ...group, target }];
  });
  if (!pending.length) return;

  section.classList.add("services--reveal");
  let remaining = pending.length;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const group = pending.find((item) => item.target === entry.target);
        if (group) section.classList.add(group.className);
        observer.unobserve(entry.target);
        remaining -= 1;
        if (remaining === 0) {
          setTimeout(() => section.classList.remove("services--reveal"), REVEAL_DURATION);
        }
      });
    },
    { rootMargin: "0px 0px -15% 0px" },
  );
  pending.forEach((group) => observer.observe(group.target));
};

export function initServices() {
  document.querySelectorAll<HTMLElement>(".services").forEach((section) => {
    initTabs(section);
    initReveal(section);
  });
}
