import { NextRequest, NextResponse } from "next/server";

/** Public App Store IDs. Apps without a listing stay unpublished. */
export const APP_STORE_IDS = {
  "spill-it": "6758108818",
  nighty: "6804306705",
} as const;

export type AppStoreSlug =
  | keyof typeof APP_STORE_IDS
  | "fab"
  | "gonaughty"
  | "1-minute-rule";

/** App Store country codes Apple accepts in the URL path. */
const APP_STORE_COUNTRIES = new Set([
  "ae", "ag", "ai", "al", "am", "ao", "ar", "at", "au", "az", "bb", "be", "bf",
  "bg", "bh", "bj", "bm", "bn", "bo", "br", "bs", "bt", "bw", "by", "bz", "ca",
  "cd", "cg", "ch", "ci", "cl", "cm", "cn", "co", "cr", "cv", "cy", "cz", "de",
  "dk", "dm", "do", "dz", "ec", "ee", "eg", "es", "fi", "fj", "fm", "fr", "ga",
  "gb", "gd", "ge", "gh", "gm", "gr", "gt", "gw", "gy", "hk", "hn", "hr", "hu",
  "id", "ie", "il", "in", "iq", "is", "it", "jm", "jo", "jp", "ke", "kg", "kh",
  "kn", "kr", "kw", "ky", "kz", "la", "lb", "lc", "lk", "lr", "lt", "lu", "lv",
  "ly", "ma", "md", "me", "mg", "mk", "ml", "mm", "mn", "mo", "mr", "ms", "mt",
  "mu", "mv", "mw", "mx", "my", "mz", "na", "ne", "ng", "ni", "nl", "no", "np",
  "nz", "om", "pa", "pe", "pg", "ph", "pk", "pl", "pt", "pw", "py", "qa", "ro",
  "rs", "ru", "rw", "sa", "sb", "sc", "se", "sg", "si", "sk", "sl", "sn", "sr",
  "st", "sv", "sz", "tc", "td", "th", "tj", "tm", "tn", "to", "tr", "tt", "tw",
  "tz", "ua", "ug", "us", "uy", "uz", "vc", "ve", "vg", "vn", "vu", "ws", "xk",
  "ye", "za", "zm", "zw",
]);

function resolveCountry(request: NextRequest): string | null {
  const vercelCountry = request.headers.get("x-vercel-ip-country");
  if (vercelCountry) {
    const code = vercelCountry.toLowerCase();
    if (APP_STORE_COUNTRIES.has(code)) return code;
  }

  const cfCountry = request.headers.get("cf-ipcountry");
  if (cfCountry && cfCountry !== "XX") {
    const code = cfCountry.toLowerCase();
    if (APP_STORE_COUNTRIES.has(code)) return code;
  }

  return null;
}

function appStoreUrl(appId: string, country: string | null) {
  return country
    ? `https://apps.apple.com/${country}/app/id${appId}`
    : `https://apps.apple.com/app/id${appId}`;
}

export function redirectApp(request: NextRequest, slug: AppStoreSlug) {
  const appId =
    slug in APP_STORE_IDS
      ? APP_STORE_IDS[slug as keyof typeof APP_STORE_IDS]
      : null;

  if (!appId) {
    return NextResponse.redirect(new URL("/", request.url), 302);
  }

  return NextResponse.redirect(appStoreUrl(appId, resolveCountry(request)), 302);
}
