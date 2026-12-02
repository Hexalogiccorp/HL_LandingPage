import { alreadySeen } from "../../shared/revealMemory/revealMemory";

const showAlert = (alert: HTMLElement | null, animation: string) => {
  if (!alert) return;
  alert.style.animation = "none";
  void alert.offsetWidth;
  alert.style.animation = animation;
};

const SUCCESS_ANIMATION = `
  fadeIn 0.4s ease forwards,
  successGlowBorder 1s ease forwards,
  fadeOut 0.6s ease 3s forwards,
  successGlowOff 0.6s ease 3s forwards
`;

const ERROR_ANIMATION = `
  fadeIn 0.4s ease forwards,
  errorGlowBorder 1s ease forwards,
  fadeOut 0.6s ease 3s forwards,
  errorGlowOff 0.6s ease 3s forwards
`;

const initReveal = (section: HTMLElement) => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const targets = section.querySelectorAll<HTMLElement>(
    ".contact-title, .contact-subtitle, .contact-detail, .contact-group, .contact-consent, .contact-submit",
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("contact-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  targets.forEach((el) => {
    if (alreadySeen(el)) el.classList.add("contact-visible");
    else observer.observe(el);
  });
  section.classList.add("contact--reveal");
};

export function initContactForm() {
  const section = document.querySelector<HTMLElement>(".contact");
  if (section) initReveal(section);

  const form = document.querySelector<HTMLFormElement>(".contact-form");
  const successAlert = document.querySelector<HTMLElement>(".alert-container");
  const errorAlert = document.querySelector<HTMLElement>(".alert-container-error");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);

    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
    })
      .then((response) => {
        if (!response.ok) throw new Error("Error al enviar correo");
        showAlert(successAlert, SUCCESS_ANIMATION);
        window.history.replaceState({}, document.title, window.location.pathname);
        form.reset();
      })
      .catch(() => showAlert(errorAlert, ERROR_ANIMATION));
  });
}
