// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from "@astrojs/sitemap";

export default defineConfig({
    site: "https://hexalogiccorp.com",
    trailingSlash: "never",
    build: {
        format: "file",
    },
    integrations: [sitemap({ filter: (page) => !page.endsWith("/en/404") })],
});
