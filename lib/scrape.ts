import * as cheerio from "cheerio";

export type ScrapeTarget = {
  name: string;
  url: string;
  itemSelector: string;
  titleSelector: string;
  priceSelector?: string;
  locationSelector?: string;
  linkSelector?: string;
};

export type Listing = {
  source: string;
  title: string;
  price?: string;
  location?: string;
  url?: string;
};

export async function scrapeTarget(target: ScrapeTarget, limit: number) {
  const response = await fetch(target.url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (compatible; EkDoDoBot/1.0; +https://122estates.in)"
    }
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${target.name}: ${response.status}`);
  }

  const html = await response.text();
  const $ = cheerio.load(html);
  const listings: Listing[] = [];

  $(target.itemSelector)
    .slice(0, limit)
    .each((_, element) => {
      const title = $(element).find(target.titleSelector).text().trim();
      if (!title) return;

      const price = target.priceSelector
        ? $(element).find(target.priceSelector).text().trim()
        : undefined;
      const location = target.locationSelector
        ? $(element).find(target.locationSelector).text().trim()
        : undefined;
      const link = target.linkSelector
        ? $(element).find(target.linkSelector).attr("href")
        : undefined;

      listings.push({
        source: target.name,
        title,
        price,
        location,
        url: link
      });
    });

  return listings;
}

export function parseTargetsFromEnv() {
  const raw = process.env.SCRAPE_TARGETS_JSON;
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as ScrapeTarget[];
  } catch (error) {
    console.error("Invalid SCRAPE_TARGETS_JSON", error);
    return [];
  }
}
