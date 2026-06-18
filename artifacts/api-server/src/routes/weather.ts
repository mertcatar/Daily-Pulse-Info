import { Router } from "express";

const router = Router();

const WMO_CODES: Record<number, string> = {
  0: "Açık",
  1: "Çoğunlukla açık",
  2: "Parçalı bulutlu",
  3: "Bulutlu",
  45: "Sisli",
  48: "Dondurucu sis",
  51: "Hafif çisenti",
  53: "Orta çisenti",
  55: "Yoğun çisenti",
  61: "Hafif yağmurlu",
  63: "Orta yağmurlu",
  65: "Şiddetli yağmur",
  71: "Hafif kar",
  73: "Orta kar",
  75: "Yoğun kar",
  80: "Hafif sağanak",
  81: "Orta sağanak",
  82: "Şiddetli sağanak",
  95: "Gök gürültülü fırtına",
  96: "Dolu ile fırtına",
  99: "Şiddetli dolu ile fırtına",
};

function getWeatherIcon(code: number): string {
  if (code === 0) return "sun";
  if (code <= 2) return "cloud-sun";
  if (code <= 3) return "cloud";
  if (code <= 48) return "cloud-fog";
  if (code <= 55) return "cloud-drizzle";
  if (code <= 65) return "cloud-rain";
  if (code <= 77) return "cloud-snow";
  if (code <= 82) return "cloud-rain-wind";
  return "cloud-lightning";
}

router.get("/weather", async (req, res) => {
  try {
    const url =
      "https://api.open-meteo.com/v1/forecast" +
      "?latitude=36.8969&longitude=30.7133" +
      "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,apparent_temperature" +
      "&daily=temperature_2m_max,temperature_2m_min" +
      "&timezone=Europe%2FIstanbul";

    const resp = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!resp.ok) throw new Error("Weather API error");
    const data = (await resp.json()) as {
      current: {
        temperature_2m: number;
        apparent_temperature: number;
        relative_humidity_2m: number;
        wind_speed_10m: number;
        weather_code: number;
      };
      daily: {
        temperature_2m_max: number[];
        temperature_2m_min: number[];
      };
    };

    const code = data.current.weather_code;

    res.json({
      city: "Antalya",
      temperature: Math.round(data.current.temperature_2m),
      feels_like: Math.round(data.current.apparent_temperature),
      humidity: data.current.relative_humidity_2m,
      wind_speed: Math.round(data.current.wind_speed_10m),
      description: WMO_CODES[code] ?? "Bilinmiyor",
      icon: getWeatherIcon(code),
      min_temp: Math.round(data.daily.temperature_2m_min[0] ?? 0),
      max_temp: Math.round(data.daily.temperature_2m_max[0] ?? 0),
    });
  } catch (err) {
    res.status(502).json({ error: "Hava durumu alınamadı" });
  }
});

export default router;
