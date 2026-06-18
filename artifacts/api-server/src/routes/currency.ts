import { Router } from "express";

const router = Router();

router.get("/currency", async (req, res) => {
  try {
    const [usdResp, xauResp] = await Promise.all([
      fetch(
        "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json",
        { signal: AbortSignal.timeout(8000) }
      ),
      fetch(
        "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/xau.json",
        { signal: AbortSignal.timeout(8000) }
      ),
    ]);

    if (!usdResp.ok || !xauResp.ok) throw new Error("Currency API error");

    const usdData = (await usdResp.json()) as { usd: Record<string, number> };
    const xauData = (await xauResp.json()) as { xau: Record<string, number> };

    const usd_try = usdData.usd["try"] ?? 0;
    const eur_usd = 1 / (usdData.usd["eur"] ?? 1);
    const eur_try = eur_usd * usd_try;

    const gold_ounce_usd = xauData.xau["usd"] ?? 0;
    const gold_ounce_try = xauData.xau["try"] ?? gold_ounce_usd * usd_try;
    const gold_gram_try = gold_ounce_try / 31.1035;

    res.json({
      usd_try: Math.round(usd_try * 100) / 100,
      eur_try: Math.round(eur_try * 100) / 100,
      gold_gram_try: Math.round(gold_gram_try * 100) / 100,
      gold_ounce_usd: Math.round(gold_ounce_usd * 100) / 100,
      updated_at: new Date().toISOString(),
    });
  } catch (err) {
    res.status(502).json({ error: "Döviz bilgisi alınamadı" });
  }
});

export default router;
