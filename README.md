<div align="center">

# JoyTop

**Navoiy viloyatida biznes uchun noturar joy ijarasi: 3D ko'rik, AI filtr, xarita va shartnoma bitta joyda.**

<a href="https://joytop-uz.vercel.app"><img src="docs/ochish.svg" width="340" alt="Jonli saytni ochish"></a>

### [joytop-uz.vercel.app](https://joytop-uz.vercel.app)

<a href="https://joytop-uz.vercel.app"><img src="docs/joytop.jpg" width="100%" alt="JoyTop bosh sahifasi"></a>

Ro'yxatdan o'tmasdan ham ko'rish mumkin. Ro'yxatdan o'tib sinash uchun SMS kodi: `4829`, JSHSHIR oynasida «Sinov raqamini qo'yish» tugmasini bosing.

</div>

## Ishga tushirish

Qo'shimcha kutubxona o'rnatish shart emas, faqat Node.js 20.3+ kerak.

```bash
node server.js
```

Brauzerda `http://localhost:4829` ni oching. Sinov SMS kodi: `4829`.

## Jonli AI

1. `.env.example` nusxasini `.env` deb saqlang.
2. `GEMINI_API_KEY` ga o'z Gemini kalitingizni yozing va serverni qayta ishga tushiring.

Kalit faqat serverda turadi, brauzerga chiqmaydi. Kalit bo'lmasa AI javob o'ylab chiqarmaydi, ulanmaganini aytadi.
Gemini band bo'lsa (503), server o'zi qayta so'raydi, keyin `GEMINI_SPARE` modeliga o'tadi.

## Vercel'ga joylash

`npx vercel deploy --prod`. Kalitni loyiha sozlamalarida `GEMINI_API_KEY` nomi bilan Production uchun maxfiy saqlang, keyin qayta joylang.

## O'z serveringizga joylash

`HOST=0.0.0.0` va kerak bo'lsa `PORT` ni bering, oldiga HTTPS qo'ying (geolokatsiya HTTPS siz ishlamaydi).

## Hisob turlari

- **Mehmon** – katalog, narx, xarita, 3D ko'rik va AI ochiq. Egasining raqami, so'rov va shartnoma yopiq.
- **Ijarachi** va **mulkdor** – rol ro'yxatdan o'tishda tanlanadi va keyin almashmaydi. Ikkala tomonni bitta brauzerda ko'rsatish uchun ikki xil telefon raqami bilan ro'yxatdan o'ting.
- Telefon tasdiqlangach JSHSHIR so'raladi, kiritilmaguncha hisob ochilmaydi. Raqam uzunligi va tug'ilgan sanaga mosligi tekshiriladi, davlat bazasiga ulanmagan. U faqat brauzerda saqlanadi. Namoyishda «Sinov raqamini qo'yish» tugmasidan foydalaning.

## AI filtr

Katalogda «Kafe uchun 5 mln gacha, gazi bor» kabi gap yoziladi, AI uni filtrlarga aylantiradi (`lib/ai.js`, `mode: 'filter'`). AI javob bermasa, qidiruv kalit so'zlar bo'yicha davom etadi.

## Namuna holatidagi qismlar

- SMS, ONE ID, kadastr, to'lov, kommunal kompaniyalar va jonli kameralar haqiqiy xizmatlarga ulanmagan.
- E'lonlar, ustalar va baholar namuna.
- Ma'lumotlar shu brauzerda (`localStorage`) saqlanadi: ikki alohida telefon bir-birining so'rovini ko'rmaydi. Haqiqiy ishga tushirish uchun umumiy baza va serverdagi ro'yxatdan o'tish kerak.
- Xarita va shriftlar internet talab qiladi. Ko'p foydalanuvchi bo'lsa, OpenStreetMap o'rniga alohida xarita xizmatini ulang.
- Shartnoma shablonlarini ishlatishdan oldin yuristga ko'rsating.

## Tuzilishi

- `server.js` – saytni kompyuterda yoki o'z serveringizda ishga tushiradi
- `lib/ai.js` – jonli AI (Gemini) qismi, `api/` – shu qismning Vercel funksiyalari, `vercel.json` – Vercel sozlamasi
- `public/js/engine.js` – suratdan 3D makon yasovchi qism
- `public/js/journey.js` – bosh sahifadagi scroll sayohati
- `public/js/app.js` – barcha sahifalar va amallar
- `public/js/rules.js` – mulkdor qoidalari, jarimalar va soliq hisobi. BHM yoki stavka o'zgarsa, fayl boshidagi `LAW` ni yangilang
- `public/js/map.js`, `data.js`, `i18n.js`, `photos.js` – xarita, namuna e'lonlar, tarjima, suratlar
