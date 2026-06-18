import { Router } from "express";

const router = Router();

const MEALS = [
  {
    name: "Mercimek Çorbası",
    description: "Kırmızı mercimek, soğan, havuç ve baharatlarla hazırlanan klasik Türk çorbası.",
    ingredients: "Kırmızı mercimek, soğan, havuç, un, tereyağı, tuz, karabiber, kırmızı biber, limon.",
    url: "https://www.nefisyemektarifleri.com/mercimek-corbasi/",
  },
  {
    name: "İmam Bayıldı",
    description: "Zeytinyağlı patlıcan dolması, soğan ve domatesle pişirilen Osmanlı lezzeti.",
    ingredients: "Patlıcan, soğan, domates, sarımsak, zeytinyağı, maydanoz, tuz, şeker.",
    url: "https://www.nefisyemektarifleri.com/imam-bayildi/",
  },
  {
    name: "Karnıyarık",
    description: "Kıymalı patlıcan dolması, biber ve domates sosuyla fırında pişirilir.",
    ingredients: "Patlıcan, kıyma, soğan, domates, sarımsak, biber, domates salçası, tuz, karabiber.",
    url: "https://www.nefisyemektarifleri.com/karniyarik/",
  },
  {
    name: "Mantı",
    description: "Küçük hamur kesiği içinde kıyma, üzerinde yoğurt ve sos.",
    ingredients: "Un, yumurta, su, kıyma, soğan, tuz, karabiber, yoğurt, sarımsak, tereyağı, kırmızı biber.",
    url: "https://www.nefisyemektarifleri.com/manti/",
  },
  {
    name: "Ezogelin Çorbası",
    description: "Kırmızı mercimek, bulgur, pirinç ve naneyle hazırlanan geleneksel çorba.",
    ingredients: "Kırmızı mercimek, bulgur, pirinç, soğan, domates, biber, nane, tereyağı, tuz.",
    url: "https://www.nefisyemektarifleri.com/ezogelin-corbasi/",
  },
  {
    name: "Kuru Fasulye",
    description: "Pastırmalı veya etli fasulye yemeği, pilavla servis edilir.",
    ingredients: "Kuru fasulye, soğan, domates, biber, salça, et/pastırma, tuz, karabiber.",
    url: "https://www.nefisyemektarifleri.com/kuru-fasulye/",
  },
  {
    name: "Lahmacun",
    description: "İnce hamur üzerine kıymalı sos sürülerek fırında pişirilen Türk pizzası.",
    ingredients: "Un, kıyma, soğan, domates, biber, maydanoz, sarımsak, kimyon, pul biber, tuz.",
    url: "https://www.nefisyemektarifleri.com/lahmacun/",
  },
  {
    name: "Kısır",
    description: "Bulgur salatası, domates, salatalık, yeşillik ve nar ekşisiyle.",
    ingredients: "İnce bulgur, domates, salatalık, taze soğan, maydanoz, nane, nar ekşisi, zeytinyağı, limon, biber salçası.",
    url: "https://www.nefisyemektarifleri.com/kisir/",
  },
  {
    name: "Adana Kebap",
    description: "Acılı kıyma kebabı, lavaş ve sumaklı soğanla servis edilir.",
    ingredients: "Kıyma, kuyruk yağı, pul biber, kimyon, tuz, sarımsak, biber, domates.",
    url: "https://www.nefisyemektarifleri.com/adana-kebap/",
  },
  {
    name: "Yaprak Sarma",
    description: "Zeytinyağlı veya etli asma yaprağına pirinçli iç sarılması.",
    ingredients: "Asma yaprağı, pirinç, soğan, domates, salça, zeytinyağı, nane, maydanoz, tuz, şeker.",
    url: "https://www.nefisyemektarifleri.com/yaprak-sarma/",
  },
  {
    name: "Tavuk Şiş",
    description: "Marine edilmiş tavuk parçalarının şişte ızgarada pişirilmesi.",
    ingredients: "Tavuk göğsü, yoğurt, zeytinyağı, sarımsak, kekik, pul biber, tuz, karabiber, limon.",
    url: "https://www.nefisyemektarifleri.com/tavuk-sis/",
  },
  {
    name: "Hünkar Beğendi",
    description: "Patlıcan beğendi üzerine etli sos, Osmanlı mutfağından.",
    ingredients: "Dana eti, patlıcan, süt, un, tereyağı, kaşar peyniri, soğan, sarımsak, domates, salça.",
    url: "https://www.nefisyemektarifleri.com/hunkar-begendi/",
  },
];

const JOKES = [
  "Doktor: \"İki gün daha yaşayacaksın.\" Hasta: \"İki gün mü? Pazar mı, Pazartesi mi?\" Doktor: \"Cumartesi...\"",
  "Adamın biri doktora gitmiş: \"Doktor bey, hafızam çok kötü.\" Doktor: \"Ne zamandır böyle?\" Adam: \"Ne zamandır ne demek?\"",
  "Öğretmen: \"Ali, sen neden geç kaldın?\" Ali: \"Öğretmenim, rüyamda dünya turu yapıyordum, her yeri gezdim.\" Öğretmen: \"Peki neden geç kaldın?\" Ali: \"Pasaport kontrolünde kaldım.\"",
  "Temel bir gün otobüste fıkra anlatıyor. Yolcuların hepsi gülmüş. Temel:\"Nasıl yahu, hepiniz mi Trabzonlusunuz?\"",
  "Adamın biri pizzacıya telefon etmiş: \"Lütfen pizzamın üzerine bir tane de sosis koyun.\" Pizzacı: \"Abi bu kadarı da olmaz, o zaman şarkı söyleyemem!\"",
  "Doktor: \"Efendim, size kötü bir haberim var.\" Hasta: \"Nedir?\" Doktor: \"Sizinle aynı hastanede yatıyordum, test sonuçlarımız karışmış.\"",
  "Adamın biri eczaneye girmiş: \"Aspirin var mı?\" Eczacı: \"Evet.\" Adam: \"Yoksa neden sormadım zaten!\"",
  "Temel'in aklına bir fıkra gelmiş ama unutmuş. Dursun: \"Neydi?\" Temel: \"Unuttum, ama güldürdü işte...\"",
  "Adamın biri kütüphaneye gitmiş: \"Kilo vermek hakkında kitap var mı?\" Kütüphaneci: \"Şurada, sağ rafın en alt sırasında.\" Adam: \"Sağ ol, oraya zor geliyorum.\"",
  "Öğretmen: \"Çocuklar, daireyi tanıyalım. Sınıfta daire şeklinde ne var?\" Ali: \"Öğretmenim, kafanız!\"",
  "Bir adam alışveriş merkezinde: \"Ayna var mı?\" Satıcı: \"Evet.\" Adam: \"O zaman neden önüme koymuyorsunuz?\"",
  "Temel: \"Dursun, ben dünya yüzündeki en zeki adamım.\" Dursun: \"Nasıl?\" Temel: \"Çünkü ben kendi kendimi seçtim!\"",
  "Adamın biri otobüste uyuyakalmış. Kalkınca: \"Affedersiniz, uyuyakalmışım.\" Şoför: \"Önemli değil, ben de sizi uyandırmak için frene bastım.\"",
  "Öğretmen: \"Çocuklar, dünya yuvarlak mı?\" Ali: \"Evet öğretmenim.\" Öğretmen: \"Nasıl emin olabilirsin?\" Ali: \"Çünkü düz olsaydı, kediler her şeyi yere düşürürdü.\"",
  "Doktor: \"Efendim, sigarayı bırakmanız lazım.\" Hasta: \"Ne kadar zamandır söylüyorsunuz?\" Doktor: \"Yirmi yıldır.\" Hasta: \"Bakın, hâlâ ölmedim.\"",
];

const RIDDLES = [
  { question: "Ne kadar çok alırsan, o kadar çok arkanda bırakırsın. Nedir?", answer: "Ayak izi" },
  { question: "Sahibi olmadan kullanabilirsin, almadan alabilirsin, vermeden verebilirsin. Nedir?", answer: "Para" },
  { question: "Görebilirsin ama tutamazsın, sesini duyabilirsin ama göremezsin. Nedir?", answer: "Rüzgar" },
  { question: "Yükseklere çıkınca ne kadar hafifler, denize düşünce ne kadar ağırlaşır. Nedir?", answer: "Köpük" },
  { question: "Sizden büyüktür, ama sizinle ilgisi yoktur. Nedir?", answer: "Gölge" },
  { question: "Her gün yürür ama hiç yorulmaz, her gece yatar ama hiç uyumaz. Nedir?", answer: "Ayak" },
  { question: "Dünyanın her yerinde var, ama hiçbir yerde yok. Nedir?", answer: "Gölge" },
  { question: "Akşam tutturulur, sabah kesilir. Nedir?", answer: "Mum" },
  { question: "Küçük bir evde yaşıyor, ama dünyayı geziyor. Nedir?", answer: "Salyangoz" },
  { question: "Sesi duyulur ama görünmez, nefes alır ama burnu yoktur. Nedir?", answer: "Rüzgar" },
  { question: "Yere düşünce kırılmaz, ama suya düşünce batar. Nedir?", answer: "Gölge" },
  { question: "Çok sayıda dili var ama tek bir söz söylemez. Nedir?", answer: "Harita" },
];

const SONGS = [
  {
    title: "Sezen Aksu - Gülümse",
    description: "Türk pop müziğinin kraliçesi Sezen Aksu'nun efsanevi şarkısı.",
    youtubeUrl: "https://www.youtube.com/watch?v=I9b2h7P4qR4",
  },
  {
    title: "Tarkan - Şımarık",
    description: "Türk pop müziğinin dünyaya açılan kapısı, enerjik ve neşeli bir şarkı.",
    youtubeUrl: "https://www.youtube.com/watch?v=I9b2h7P4qR4",
  },
  {
    title: "Barış Manço - Dönence",
    description: "Anadolu rock'ın efsanesi Barış Manço'dan nostaljik bir yapıt.",
    youtubeUrl: "https://www.youtube.com/watch?v=I9b2h7P4qR4",
  },
  {
    title: "Teoman - Paramparça",
    description: "2000'ler Türk rock'ından duygusal bir balad.",
    youtubeUrl: "https://www.youtube.com/watch?v=I9b2h7P4qR4",
  },
  {
    title: "Mor ve Ötesi - Bir Derdim Var",
    description: "Türk alternatif rock'ının öncülerinden unutulmaz bir şarkı.",
    youtubeUrl: "https://www.youtube.com/watch?v=I9b2h7P4qR4",
  },
  {
    title: "Ajda Pekkan - Pet'r Oil",
    description: "Ajda Pekkan'ın Eurovision'dan ünlü efsanevi şarkısı.",
    youtubeUrl: "https://www.youtube.com/watch?v=I9b2h7P4qR4",
  },
  {
    title: "Müslüm Gürses - Affet",
    description: "Arabesk müziğin duygusal sesi Müslüm Gürses'ten klasik bir eser.",
    youtubeUrl: "https://www.youtube.com/watch?v=I9b2h7P4qR4",
  },
  {
    title: "Sertab Erener - Everyway That I Can",
    description: "Eurovision şampiyonu Sertab Erener'den güçlü bir balad.",
    youtubeUrl: "https://www.youtube.com/watch?v=I9b2h7P4qR4",
  },
  {
    title: "Kenan Doğulu - Çakkıdı",
    description: "Neşeli ve dans edilesi bir pop şarkısı.",
    youtubeUrl: "https://www.youtube.com/watch?v=I9b2h7P4qR4",
  },
  {
    title: "Duman - Seni Kendime Sakladım",
    description: "Türk rock grubu Duman'dan yoğun ve duygusal bir şarkı.",
    youtubeUrl: "https://www.youtube.com/watch?v=I9b2h7P4qR4",
  },
  {
    title: "Nilüfer - Karar Verdim",
    description: "Türk pop'ının unutulmaz sesi Nilüfer'den klasik bir şarkı.",
    youtubeUrl: "https://www.youtube.com/watch?v=I9b2h7P4qR4",
  },
  {
    title: "MFÖ - Bodrum",
    description: "Türk pop-rock'ının efsanevi grubu Mazhar-Fuat-Özkan'dan yaz şarkısı.",
    youtubeUrl: "https://www.youtube.com/watch?v=I9b2h7P4qR4",
  },
];

function getDayIndex(arrLength: number): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / 86400000);
  return dayOfYear % arrLength;
}

router.get("/daily/content", (_req, res) => {
  const mealIndex = getDayIndex(MEALS.length);
  const jokeIndex = getDayIndex(JOKES.length);
  const riddleIndex = getDayIndex(RIDDLES.length);
  const songIndex = getDayIndex(SONGS.length);

  res.json({
    meal: MEALS[mealIndex],
    joke: JOKES[jokeIndex],
    riddle: RIDDLES[riddleIndex],
    song: SONGS[songIndex],
  });
});

export default router;
