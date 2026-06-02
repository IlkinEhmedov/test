// lib/route-map.ts
export const routeMap = {
  az: {
    home: "",
    about: "haqqinda",
    tenders: "tenderler",
    "tenders-proposals": "tenderler/teklifler",
    // ... bütün 40+ səhifəni buraya əlavə et
  },
  en: {
    home: "",
    about: "about",
    tenders: "tenders",
    "tenders-proposals": "tenders/proposals",
    // ...
  },
  ru: {
    home: "",
    about: "o-nas",
    tenders: "tenderi",
    "tenders-proposals": "tenderi/predlojeniya",
    // ...
  },
};

// Slug-dan pageId tapmaq
export function getPageId(locale, slugPath) {
  const map = routeMap[locale];
  if (!map) return null;

  for (const [pageId, localizedSlug] of Object.entries(map)) {
    if (localizedSlug === slugPath) return pageId;
  }
  return null;
}
