import { Router } from "express";

const router = Router();

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;

interface YouTubeVideo {
  rank: number;
  title: string;
  channel: string;
  url: string;
  thumbnail: string | null;
  views: string | null;
  duration: string | null;
}

router.get("/trends/youtube", async (req, res) => {
  try {
    if (!YOUTUBE_API_KEY) {
      return res.status(503).json({
        error: "YouTube API key yapılandırılmamış",
      });
    }

    const url =
      "https://www.googleapis.com/youtube/v3/videos" +
      "?part=snippet,contentDetails,statistics" +
      "&chart=mostPopular" +
      "&regionCode=TR" +
      "&maxResults=10" +
      `&key=${YOUTUBE_API_KEY}`;

    const resp = await fetch(url, {
      signal: AbortSignal.timeout(10000),
      headers: {
        Accept: "application/json",
      },
    });

    if (!resp.ok) {
      const errorBody = await resp.json().catch(() => ({ error: "HTTP error" }));
      throw new Error(`YouTube API ${resp.status}: ${JSON.stringify(errorBody)}`);
    }

    const data = (await resp.json()) as {
      items?: Array<{
        id: string;
        snippet?: {
          title?: string;
          channelTitle?: string;
          thumbnails?: Record<string, { url: string }>;
        };
        statistics?: {
          viewCount?: string;
        };
        contentDetails?: {
          duration?: string;
        };
      }>;
    };

    const items = data.items ?? [];
    const videos: YouTubeVideo[] = items.map((item, i) => {
      const title = item.snippet?.title ?? "Başlıksız";
      const channel = item.snippet?.channelTitle ?? "Bilinmiyor";
      const thumbnails = item.snippet?.thumbnails ?? {};
      const thumb =
        thumbnails.high?.url ??
        thumbnails.medium?.url ??
        thumbnails.default?.url ??
        null;
      const viewCount = item.statistics?.viewCount ?? null;
      const duration = item.contentDetails?.duration ?? null;

      return {
        rank: i + 1,
        title,
        channel,
        url: `https://youtube.com/watch?v=${item.id}`,
        thumbnail: thumb,
        views: viewCount ? `${Number(viewCount).toLocaleString("tr-TR")} görüntülenme` : null,
        duration: duration ? formatDuration(duration) : null,
      };
    });

    res.json(videos);
  } catch (err) {
    res.status(502).json({ error: "YouTube gündem alınamadı" });
  }
});

function formatDuration(isoDuration: string): string {
  // Parse ISO 8601 duration (e.g., PT4M30S)
  const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return isoDuration;

  const hours = match[1] ? parseInt(match[1], 10) : 0;
  const minutes = match[2] ? parseInt(match[2], 10) : 0;
  const seconds = match[3] ? parseInt(match[3], 10) : 0;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export default router;
