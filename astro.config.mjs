import { defineConfig } from "astro/config";

export default defineConfig({
  // Astro 7 drops the spaces between inline elements by default ("CodeDeckEnglish"); keep them.
  compressHTML: true,
  site: "https://bespex.github.io",
});
