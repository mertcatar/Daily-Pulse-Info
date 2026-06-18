import { Router } from "express";
import * as cheerio from "cheerio";

const router = Router();

router.get("/trends/twitter", async (req, res) => {
  try {
    const resp = await fetch("https://trends24.in/turkey/", {
      signal: AbortSignal.timeout(10000),
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
        "Accept-Language": "tr-TR,tr;q=0.9,en-US;q=0.8,en;q=0.7",
      },
    });

    if (!resp.ok) throw new Error(`Trends24 HTTP ${resp.status}`);

    const html = await resp.text();
    const $ = cheerio.load(html);

    const trends: Array<{
      rank: number;
      topic: string;
      url: string | null;
      tweet_count: string | null;
    }> = [];

    $(".trend-card").first().find("ol li").each((i, el) => {
      const $el = $(el);
      const link = $el.find("a").first();
      const topic = link.text().trim();
      const href = link.attr("href") ?? null;
      const count = $el.find(".trend-tweet-count, .tweet-count").text().trim() || null;

      if (topic && trends.length < 20) {
        trends.push({
          rank: trends.length + 1,
          topic,
          url: href ? `https://twitter.com/search?q=${encodeURIComponent(topic)}` : null,
          tweet_count: count || null,
        });
      }
    });

    if (trends.length === 0) {
      $("ol li a, .trend-link").each((i, el) => {
        const topic = $(el).text().trim();
        if (topic && !topic.includes("\n") && trends.length < 20) {
          trends.push({
            rank: trends.length + 1,
            topic,
            url: `https://twitter.com/search?q=${encodeURIComponent(topic)}`,
            tweet_count: null,
          });
        }
      });
    }

    if (trends.length === 0) {
      throw new Error("No trends found in HTML");
    }

    res.json(trends);
  } catch (err) {
    res.status(502).json({ error: "Twitter gündemi alınamadı" });
  }
});

router.get("/trends/eksisozluk", async (req, res) => {
  try {
    const resp = await fetch("https://eksisozluk.com/basliklar/gundem", {
      signal: AbortSignal.timeout(10000),
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "tr-TR,tr;q=0.9",
        Referer: "https://eksisozluk.com/",
      },
    });

    if (!resp.ok) throw new Error(`Eksi HTTP ${resp.status}`);

    const html = await resp.text();
    const $ = cheerio.load(html);

    const trends: Array<{
      rank: number;
      topic: string;
      url: string | null;
      tweet_count: string | null;
    }> = [];

    $("ul.topic-list li, .topic-list-item, #entry-item-list li").each((i, el) => {
      const $el = $(el);
      const link = $el.find("a").first();
      const topic = link.text().trim().replace(/\s+\d+$/, "").trim();
      const href = link.attr("href");

      if (topic && trends.length < 20) {
        trends.push({
          rank: trends.length + 1,
          topic,
          url: href ? `https://eksisozluk.com${href}` : null,
          tweet_count: null,
        });
      }
    });

    if (trends.length === 0) {
      $("a[href*='/baslik/'], a[href*='--']").each((i, el) => {
        const topic = $(el).text().trim();
        const href = $(el).attr("href");
        if (topic && topic.length > 2 && trends.length < 20) {
          trends.push({
            rank: trends.length + 1,
            topic,
            url: href ? `https://eksisozluk.com${href}` : null,
            tweet_count: null,
          });
        }
      });
    }

    if (trends.length === 0) {
      throw new Error("No topics found in HTML");
    }

    res.json(trends);
  } catch (err) {
    res.status(502).json({ error: "Ekşi Sözlük gündemi alınamadı" });
  }
});

export default router;
