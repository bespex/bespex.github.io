// The bilingual pages of the site: English at the root (the addresses the site always had), German under
// /de/. Every text stands twice, side by side, as t("Deutsch", "English").
import { existsSync } from "node:fs";
import sharp from "sharp";

export type Lang = "de" | "en";

/** Addresses of the bilingual pages. */
export const routes = {
  start: { de: "/de/", en: "/" },
  spexlets: { de: "/de/spexlets/", en: "/spexlets/" },
  linux: { de: "/de/linux-werkzeuge/", en: "/linux-tools/" },
  codedeck: { de: "/de/codedeck/", en: "/codedeck/" },
  familydeck: { de: "/de/familydeck/", en: "/familydeck/" },
  pictorix: { de: "/de/pictorix/", en: "/pictorix/" },
  install: { de: "/de/installieren/", en: "/install/" },
  about: { de: "/de/ueber-mich/", en: "/about/" },
  contact: { de: "/de/kontakt/", en: "/contact/" },
  imprint: { de: "/de/impressum/", en: "/legal-notice/" },
  privacy: { de: "/de/datenschutz/", en: "/privacy/" },
} as const;
export type Page = keyof typeof routes;

const manual = {
  plan: ["tutorial/06-werkbank/", "tutorial/06-workbench/"],
  session: ["tutorial/03-session-starten/", "tutorial/03-start-session/"],
  comments: ["tutorial/04-dateien/#ai-kommentare", "tutorial/04-files/#ai-comments"],
  changes: ["tutorial/05-aenderungen/", "tutorial/05-changes/"],
  second: ["tutorial/07-zweite-meinung/", "tutorial/07-second-opinion/"],
  tutorial: ["tutorial/", "tutorial/"],
  not: ["einleitung/abgrenzung/", "introduction/what-it-is-not/"],
} as const;

/** Everything a page needs in its language. */
export function site(lang: Lang) {
  const de = lang === "de";
  return {
    lang,
    t: (german: string, english: string) => (de ? german : english),
    /** Address of a page in this language. */
    to: (page: Page, anchor = "") => routes[page][lang] + anchor,
    /** Page of the CodeDeck manual in this language. */
    man: (page: keyof typeof manual) => `/codedeck/manual/${lang}/${manual[page][de ? 0 : 1]}`,
  };
}

/** Size and source of a picture in public/site/<de|en|both>/<name>.webp, as attributes for <img>. */
export async function picture(lang: Lang, name: string, eager = false) {
  const src = [lang, "both"].map((dir) => `/site/${dir}/${name}.webp`).find((s) => existsSync(`public${s}`));
  if (!src) throw new Error(`no picture ${name} for ${lang}`);
  const { width, height } = await sharp(`public${src}`).metadata();
  return { src, width, height, decoding: "async" as const, loading: eager ? ("eager" as const) : ("lazy" as const) };
}
