// i18n/routing.ts
import { defineRouting } from 'next-intl/routing';

export const locales = ['az', 'en', 'ru'];
export const defaultLocale = 'az';

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: 'always',        // mütləq /az/, /en/ olsun
  pathnames: {
    '/': '/',
    // Buraya sadəcə daxili (internal) path-ları yazırıq.
    // Əsl lokal slug-lar backend-dən gələcək.
  }
});
