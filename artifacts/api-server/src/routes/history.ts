import { Router } from "express";

const router = Router();

router.get("/history/today", async (req, res) => {
  try {
    const now = new Date();
    const month = now.getMonth() + 1;
    const day = now.getDate();

    const url = `https://api.wikimedia.org/feed/v1/wikipedia/tr/onthisday/events/${month}/${day}`;

    const resp = await fetch(url, {
      signal: AbortSignal.timeout(10000),
      headers: {
        "User-Agent": "GundemPaneli/1.0 (gundem-paneli@example.com)",
        Accept: "application/json",
      },
    });

    if (!resp.ok) {
      throw new Error(`Wikipedia API error: ${resp.status}`);
    }

    const data = (await resp.json()) as {
      events?: Array<{
        year?: number;
        text?: string;
        pages?: Array<{ titles?: { normalized?: string } }>;
      }>;
    };

    const events = (data.events ?? []).slice(0, 10).map((e) => ({
      year: String(e.year ?? ""),
      description: e.text ?? "",
    }));

    res.json(events);
  } catch (err) {
    const now = new Date();
    const month = now.getMonth() + 1;
    const day = now.getDate();

    try {
      const enUrl = `https://api.wikimedia.org/feed/v1/wikipedia/en/onthisday/events/${month}/${day}`;
      const resp = await fetch(enUrl, {
        signal: AbortSignal.timeout(10000),
        headers: {
          "User-Agent": "GundemPaneli/1.0 (gundem-paneli@example.com)",
          Accept: "application/json",
        },
      });

      if (!resp.ok) throw new Error("English API also failed");

      const data = (await resp.json()) as {
        events?: Array<{ year?: number; text?: string }>;
      };

      const events = (data.events ?? []).slice(0, 10).map((e) => ({
        year: String(e.year ?? ""),
        description: e.text ?? "",
      }));

      res.json(events);
    } catch {
      res.status(502).json({ error: "Tarihte bugün bilgisi alınamadı" });
    }
  }
});

export default router;
