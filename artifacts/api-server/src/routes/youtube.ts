import { Router } from "express";

const router = Router();

interface YouTubeVideo {
  rank: number;
  title: string;
  channel: string;
  url: string;
  thumbnail: string | null;
  views: string | null;
  duration: string | null;
}

function extractYtInitialData(html: string): unknown | null {
  const idx = html.indexOf("ytInitialData");
  if (idx === -1) return null;

  const start = html.indexOf("=", idx) + 1;
  let braceCount = 0;
  let i = start;
  let foundFirst = false;

  while (i < html.length) {
    const c = html[i];
    if (c === "{") {
      braceCount++;
      foundFirst = true;
    } else if (c === "}") {
      braceCount--;
      if (foundFirst && braceCount === 0) {
        break;
      }
    }
    i++;
  }

  const jsonStr = html.slice(start, i + 1).trim();
  try {
    return JSON.parse(jsonStr);
  } catch {
    return null;
  }
}

function walkVideos(obj: unknown, videos: YouTubeVideo[]): void {
  if (videos.length >= 10) return;

  if (typeof obj !== "object" || obj === null) return;

  if (Array.isArray(obj)) {
    for (const item of obj) {
      walkVideos(item, videos);
      if (videos.length >= 10) return;
    }
    return;
  }

  const record = obj as Record<string, unknown>;

  // If this is a videoRenderer
  if (record.videoRenderer && typeof record.videoRenderer === "object") {
    const renderer = record.videoRenderer as Record<string, unknown>;
    const titleText =
      (renderer.title?.runs?.[0]?.text as string) ??
      (renderer.title?.simpleText as string) ??
      "Başlıksız";
    const channelName =
      (renderer.longBylineText?.runs?.[0]?.text as string) ??
      (renderer.shortBylineText?.runs?.[0]?.text as string) ??
      "Bilinmiyor";
    const vid = (renderer.videoId as string) ?? "";
    const thumb =
      (renderer.thumbnail?.thumbnails?.[0]?.url as string) ?? null;
    const viewCount =
      (renderer.shortViewCountText?.simpleText as string) ??
      (renderer.viewCountText?.simpleText as string) ??
      (renderer.shortViewCountText?.runs?.[0]?.text as string) ??
      null;
    const dur =
      (renderer.lengthText?.simpleText as string) ??
      (renderer.lengthText?.runs?.[0]?.text as string) ??
      null;

    if (vid && titleText) {
      videos.push({
        rank: videos.length + 1,
        title: titleText,
        channel: channelName,
        url: `https://youtube.com/watch?v=${vid}`,
        thumbnail: thumb,
        views: viewCount,
        duration: dur,
      });
    }
  }

  // Recurse into all other fields
  for (const key of Object.keys(record)) {
    if (key !== "videoRenderer" && key !== "videoId") {
      walkVideos(record[key], videos);
      if (videos.length >= 10) return;
    }
  }
}

router.get("/trends/youtube", async (req, res) => {
  try {
    const resp = await fetch(
      "https://www.youtube.com/feed/trending?persist_gl=1&gl=TR",
      {
        signal: AbortSignal.timeout(12000),
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          Accept:
            "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
          "Accept-Language": "tr-TR,tr;q=0.9",
          "Accept-Encoding": "gzip, deflate",
          Cookie: "CONSENT=YES+TR.tr+;",
        },
      },
    );

    if (!resp.ok) throw new Error(`YouTube HTTP ${resp.status}`);

    const html = await resp.text();
    const data = extractYtInitialData(html);

    if (!data) {
      return res.status(502).json({
        error: "YouTube verileri çözümlenemedi",
      });
    }

    const videos: YouTubeVideo[] = [];
    walkVideos(data, videos);

    if (videos.length === 0) {
      return res.status(502).json({
        error: "YouTube gündem verileri alınamadı",
      });
    }

    res.json(videos);
  } catch (err) {
    res.status(502).json({ error: "YouTube gündem alınamadı" });
  }
});

export default router;
