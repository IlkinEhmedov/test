// lib/reverseRoutes.js
import { routeManifest } from "./routeManifest";

export const buildReverseRoutes = () => {
  const result = {};

  for (const key in routeManifest) {
    const item = routeManifest[key];

    for (const locale in item.locales) {
      const slug = item.locales[locale].replace("/", "");

      if (!result[locale]) result[locale] = {};
      result[locale][slug] = item.page.replace("/", "");
    }
  }

  return result;
};