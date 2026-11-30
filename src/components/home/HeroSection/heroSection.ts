const START_DELAY = 1200;
const MIN_DURATION = 6000;
const MAX_DURATION = 10000;
const MAX_RISE = 0.75;
const PAIR_GAP_FACTOR = 0.3;
const STATIC_GLOW_QUERY = "(max-width: 768px)";

const random = (min: number, max: number) => min + Math.random() * (max - min);

const createGlowDrift = (background: HTMLElement) => {
  const mainGlow = background.querySelector<HTMLElement>(".hero-glow--main");
  const rightGlow = background.querySelector<HTMLElement>(".hero-glow--right");
  if (!mainGlow) return null;

  let timer: number | undefined;
  let running = false;

  const moveToRandomPoint = () => {
    const width = background.clientWidth;
    const height = background.clientHeight;
    const mainX = mainGlow.offsetLeft;
    const pairGap = (mainGlow.offsetWidth + (rightGlow?.offsetWidth ?? 0)) * PAIR_GAP_FACTOR;

    const x = random(-mainX, width - mainX - pairGap);
    const y = random(-height * MAX_RISE, 0);
    const duration = random(MIN_DURATION, MAX_DURATION);

    background.style.transitionDuration = `${duration}ms`;
    background.style.setProperty("--hero-drift-bottom-x", `${x}px`);
    background.style.setProperty("--hero-drift-bottom-y", `${y}px`);

    timer = window.setTimeout(moveToRandomPoint, duration * 0.85);
  };

  return {
    start: (delay: number) => {
      if (running) return;
      running = true;
      timer = window.setTimeout(moveToRandomPoint, delay);
    },
    stop: () => {
      running = false;
      window.clearTimeout(timer);
    },
  };
};

export function initHeroSection() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const staticGlow = window.matchMedia(STATIC_GLOW_QUERY).matches;

  document.querySelectorAll<HTMLElement>(".hero").forEach((hero) => {
    const background = hero.querySelector<HTMLElement>(".hero-bg");
    if (!background) return;

    const drift = staticGlow ? null : createGlowDrift(background);
    let firstStart = true;

    const observer = new IntersectionObserver(([entry]) => {
      hero.classList.toggle("hero--paused", !entry.isIntersecting);
      if (!drift) return;
      if (entry.isIntersecting) {
        drift.start(firstStart ? START_DELAY : 0);
        firstStart = false;
      } else {
        drift.stop();
      }
    });
    observer.observe(hero);
  });
}
