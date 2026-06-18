import { Router } from "express";

const router = Router();

const EVENTS = [
  {
    title: "Antalya Devlet Tiyatrosu - 'Keşanlı Ali'",
    venue: "Antalya Devlet Tiyatrosu",
    date: "Bu akşam 20:00",
    description: "Türk tiyatrosunun klasik eserlerinden Keşanlı Ali Destanı, modern bir yorumla sahneleniyor.",
    url: "https://www.antalyadtt.gov.tr",
  },
  {
    title: "Kaleiçi'nde Akşam Yürüyüşü",
    venue: "Kaleiçi, Antalya",
    date: "Her akşam 19:00",
    description: "Antalya'nın tarihi merkezi Kaleiçi'nde rehberli yürüyüş turu.",
    url: "https://www.antalya.com.tr",
  },
  {
    title: "Antalya Konyaaltı Sahil Konserleri",
    venue: "Konyaaltı Sahil Bandı",
    date: "Bu hafta sonu 19:00",
    description: "Yaz akşam konserleri yerel sanatçılar ve müzik gruplarıyla devam ediyor.",
    url: "https://www.antalya.bel.tr",
  },
  {
    title: "Antalya Arkeoloji Müzesi Gezisi",
    venue: "Antalya Müzesi",
    date: "Her gün 08:30 - 17:30",
    description: "Perge, Aspendos ve Side'den getirilen antik eserlerin sergilendiği dünyaca ünlü müze.",
    url: "https://muze.gov.tr",
  },
  {
    title: "Yat Limanı Günbatımı Tekne Turu",
    venue: "Antalya Yat Limanı",
    date: "Her gün 18:00",
    description: "Akdeniz'in günbatımını tekne turuyla izleme fırsatı.",
    url: "https://www.antalya.com.tr",
  },
  {
    title: "Aspendos Antik Tiyatrosu Ziyaret",
    venue: "Serik, Aspendos",
    date: "Her gün 08:00 - 19:00",
    description: "Dünyanın en iyi korunmuş antik tiyatrosu olan Aspendos'a günlük ziyaret.",
    url: "https://muze.gov.tr",
  },
  {
    title: "Düden Şelalesi Doğa Yürüyüşü",
    venue: "Kepez, Düden Şelalesi",
    date: "Her gün 09:00 - 18:00",
    description: "Düden Şelalesi çevresinde rehberli doğa yürüyüşü.",
    url: "https://www.antalya.com.tr",
  },
  {
    title: "Antalya Fuar ve Kongre Merkezi Etkinlikleri",
    venue: "ANFAŞ",
    date: "Takvimdeki etkinliklere göre",
    description: "Antalya'nın en büyük fuar ve kongre merkezindeki güncel etkinlikler.",
    url: "https://www.anfas.com.tr",
  },
];

router.get("/events/antalya", (_req, res) => {
  res.json(EVENTS);
});

export default router;
