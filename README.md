# Sichqoncha va klaviatura ustasi

5-sinf informatika darsi uchun o‘quv o‘yini. 8 ta bosqich, har birida 3 ta raund:
sichqoncha (chertish, ikki marta chertish, o‘ng tugma, sudrab o‘tkazish, g‘ildirak) va klaviatura
(maxsus tugmalar, tezkor tugmalar, tayanch qator). Vaqt hisoblagichi, pauza va ekrandagi
sichqoncha hamda klaviatura (taqdimot uchun) bor. Natijalar o‘qituvchiga ko‘rinadi.

**O‘yin havolasi:** https://siroj1202.github.io/sichqoncha-klaviatura-ustasi/

## 1. GitHub Pages ni yoqish (bir marta)

1. Omborda **Settings → Pages** ga kiring.
2. **Build and deployment → Source: Deploy from a branch**.
3. **Branch: main**, papka **/ (root)**, **Save**.
4. 1–2 daqiqadan keyin yuqoridagi havola ochiladi.

## 2. Sinfda ishga tushirish

| Holat | Qanday |
|---|---|
| Internet bor | Har bir kompyuterda brauzerda havolani oching (yoki QR kod: `qr.svg`). Ish stoliga yorliq qilib qo‘ysangiz, qayta yozish shart emas. |
| Internet yo‘q | Shu ombordan **Code → Download ZIP** qiling, flesh-xotira orqali har bir kompyuterga nusxalang va `index.html` ni brauzerda oching. Hech narsa o‘rnatish shart emas. |

Har bir kompyuterni ajratish uchun havolaga raqam qo‘shing: `.../?pc=7`. Natijada "PC" ustunida 7 chiqadi.

## 3. Natijalar qayerda saqlanadi

O‘quvchi boshlashda **ism-familiya va sinfini** yozadi. Har bir bosqich tugaganda
natija (yulduz, xato, vaqt) **shu kompyuterning brauzerida** saqlanadi.
Qo‘shimcha ravishda Google Jadvalga yuboriladi (agar ulangan bo‘lsa).

- Internet uzilsa, natija kompyuterda qoladi va internet qaytganda o‘zi yuboriladi.
- O‘qituvchi paneli: o‘yin sahifasi pastidagi **👩‍🏫 O‘qituvchi** tugmasi (parol `config.js` da, boshlang‘ich: `2026`). Unda shu kompyuterdagi natijalar jadvali, **CSV yuklab olish**, **qayta yuborish** va **tozalash** bor.
- **Diqqat:** brauzer ma’lumotlarini tozalasangiz yoki boshqa brauzerda ochsangiz, o‘sha kompyuterdagi saqlangan natijalar ko‘rinmaydi. Dars oxirida CSV oling yoki jadval ulangan bo‘lsin.

### A) Google Jadval (internet bor bo‘lsa, eng qulay)

1. Yangi Google Jadval (Sheets) yarating.
2. **Kengaytmalar (Extensions) → Apps Script** ni oching.
3. `apps-script/Code.gs` faylining mazmunini ichiga to‘liq nusxalab qo‘ying. Ixtiyoriy: `SECRET` ga so‘z yozing.
4. **Deploy → New deployment → Web app**. *Execute as:* **Me**. *Who has access:* **Anyone**. **Deploy**, ruxsat bering.
5. Chiqqan **Web app URL** (oxiri `/exec`) ni `config.js` dagi `SHEET_URL` ga qo‘ying. `SECRET` yozgan bo‘lsangiz, `SHEET_KEY` ga ham shuni yozing.
6. Natija: jadvalda **Natijalar** (har bir urinish) va **Reyting** (har bir o‘quvchining eng yaxshi natijalari yig‘indisi) varaqlari o‘zi paydo bo‘ladi.

Jadvalni boshqalarga ochmang: unda bolalarning ismi bor. "Anyone" ruxsati faqat natija **yozish** uchun veb-ilovaga beriladi, jadvalning o‘ziga emas.

### B) Internetsiz: CSV fayllarni birlashtirish

1. Dars oxirida har bir kompyuterda **👩‍🏫 O‘qituvchi → CSV yuklab olish**.
2. Fayllarni bitta joyga yig‘ing (flesh-xotira).
3. `teacher.html` ni oching (internet shart emas), **CSV fayllarni tanlash** orqali hammasini tanlang.
4. Sinf bo‘yicha saralangan **Reyting** va barcha urinishlar jadvali chiqadi.

## 4. Taqdimotda ko‘rsatish

- O‘qituvchi kompyuterida havolani oching, **F11** (to‘liq ekran). Yuqoridagi **A+** bilan sichqoncha va klaviatura rasmini kattalashtiring, **🖱️ / ⌨️** tugmalari bilan ko‘rsating yoki yashiring.
- O‘quvchilarga: slaydga `qr.svg` rasmini va havolani qo‘ying.

## 5. O‘zgartirish va qo‘shish

Barcha o‘yin kodi `index.html` ichida (bitta fayl).

| Nimani o‘zgartirmoqchisiz | Qayerda |
|---|---|
| Raundlar soni, qiyinligi, matnlar | `index.html` ichida `const LV=[` ro‘yxati. Har bosqichning `R:[...]` qatori raundlarni belgilaydi. |
| Yangi bosqich qo‘shish | `LV` ro‘yxatiga yangi element qo‘shing (`e`, `n`, `h`, `R`, `run`). Boshqa joyni o‘zgartirish shart emas. |
| Natija saqlash, o‘qituvchi paneli | `index.html` oxiridagi "Natijalarni saqlash" bo‘limi |
| Google Jadval, parol | `config.js` |
| Reyting hisoblash | `apps-script/Code.gs` va `teacher.html` ichidagi `aggregate` |

## Fayllar

- `index.html`: o‘yin
- `config.js`: sozlamalar (jadval havolasi, o‘qituvchi paroli)
- `teacher.html`: CSV fayllarni birlashtirib reyting chiqaradi
- `apps-script/Code.gs`: Google Jadvalga yozuvchi skript
- `qr.svg`: o‘yin havolasi QR kodi
