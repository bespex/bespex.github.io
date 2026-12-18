// Download links of FamilyDeck and Pictorix, looked up when the site is built; without an answer from
// GitHub they lead to the list of releases.
import { apps, type App } from "../data/apps";
import { latestRelease } from "./releases";

export async function downloads(slug: string) {
  const app = apps.find((a) => a.slug === slug) ?? ({ slug, repo: "bespex/FamilyDeck", tagPrefix: "v" } as App);
  const list = `https://github.com/${app.repo}/releases/latest`;
  const release = await latestRelease(app);
  return { appImage: release?.appImage ?? list, deb: release?.deb ?? list, windows: release?.windows ?? list, list };
}
