import { Router } from "express";
import Parser from "rss-parser";

const router = Router();
const parser = new Parser({
  timeout: 10000,
  headers: {
    "User-Agent":
      "Mozilla/5.0 (compatible; GundemPaneli/1.0)",
    Accept: "application/rss+xml, application/xml, text/xml",
  },
});

const TURKEY_FEEDS = [
  "https://www.haberturk.com/rss",
  "https://www.ntv.com.tr/gundem.rss",
  "https://www.hurriyet.com.tr/rss/anasayfa",
];

const WORLD_FEEDS = [
  "https://feeds.bbci.co.uk/news/world/rss.xml",
  "https://feeds.reuters.com/reuters/worldNews",
  "https://rss.cnn.com/rss/edition_world.rss",
];

async function fetchFeed(url: string) {
  try {
    const feed = await parser.parseURL(url);
    return feed.items ?? [];
  } catch {
    return [];
  }
}

router.get("/news/turkey", async (req, res) => {
  try {
    const results = await Promise.allSettled(TURKEY_FEEDS.map(fetchFeed));

    const allItems: Array<{
      title: string;
      description: string | null;
      url: string;
      source: string;
      published_at: string | null;
    }> = [];

    const sources = ["Haber Türk", "NTV", "Hürriyet"];

    results.forEach((result, i) => {
      if (result.status === "fulfilled") {
        result.value.slice(0, 3).forEach((item) => {
          allItems.push({
            title: item.title ?? "",
            description: item.contentSnippet ?? item.summary ?? null,
            url: item.link ?? "",
            source: sources[i] ?? "Haber",
            published_at: item.pubDate ?? item.isoDate ?? null,
          });
        });
      }
    });

    const unique = allItems
      .filter((item) => item.title && item.url)
      .slice(0, 5);

    res.json(unique);
  } catch (err) {
    res.status(502).json({ error: "Türkiye haberleri alınamadı" });
  }
});

router.get("/news/world", async (req, res) => {
  try {
    const results = await Promise.allSettled(WORLD_FEEDS.map(fetchFeed));

    const allItems: Array<{
      title: string;
      description: string | null;
      url: string;
      source: string;
      published_at: string | null;
    }> = [];

    const sources = ["BBC World", "Reuters", "CNN"];

    results.forEach((result, i) => {
      if (result.status === "fulfilled") {
        result.value.slice(0, 3).forEach((item) => {
          allItems.push({
            title: item.title ?? "",
            description: item.contentSnippet ?? item.summary ?? null,
            url: item.link ?? "",
            source: sources[i] ?? "World",
            published_at: item.pubDate ?? item.isoDate ?? null,
          });
        });
      }
    });

    const unique = allItems
      .filter((item) => item.title && item.url)
      .slice(0, 5);

    res.json(unique);
  } catch (err) {
    res.status(502).json({ error: "Dünya haberleri alınamadı" });
  }
});

export default router;
