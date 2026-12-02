export type Lang = "es" | "en";

export const routes = {
  home: { es: "/", en: "/en" },
  about: { es: "/sobre-nosotros", en: "/en/about-us" },
  process: { es: "/proceso", en: "/en/process" },
  privacy: { es: "/privacidad", en: "/en/privacy" },
  terms: { es: "/terminos", en: "/en/terms" },
  notFound: { es: "/404", en: "/en/404" },
} satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

const normalizePath = (path: string) => path.replace(/\.html$/, "").replace(/\/$/, "") || "/";

export const getLang = (url: URL): Lang => {
  const path = normalizePath(url.pathname);
  return path === "/en" || path.startsWith("/en/") ? "en" : "es";
};

export const getRoute = (key: RouteKey, lang: Lang) => routes[key][lang];

export const sectionHref = (lang: Lang, id: string) =>
  `${lang === "en" ? "/en" : "/"}#${id}`;

export const getAlternates = (path: string): Record<Lang, string> => {
  const normalized = normalizePath(path);
  const match = Object.values(routes).find((route) => route.es === normalized || route.en === normalized);
  return match ?? routes.home;
};
