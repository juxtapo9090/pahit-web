# Pahit-web

Tools untuk web yang pahit — generated stupid ads, anti-adblock/anti-DevTools detectors, popup yang keluar tanpa henti, dan tab yang spawn banyak-banyak.

Dua pendekatan, satu repo:

- **Extension (MV3)** — block pada network layer sebelum detector sampai ke page. Untuk site yang agresif dan berulang.
- **Userscript (Tampermonkey)** — patch page-side JavaScript bila extension overkill atau site-specific belum ada extension.

## Apa ini, dan apa ia bukan

Ini **bukan bypass DRM, paywall, atau payment**. Tiada satu pun tool di sini menyalin kandungan berbayar, memintas login, atau membuka akses yang sepatutnya dikunci.

Yang tool di sini buat ialah **block script yang kunci page sendiri**:

- Popup "disable your adblock" yang gantikan page asal → halaman tak boleh diguna langsung.
- Detector anti-DevTools yang disable semua klik dan scroll bila sesiapa buka Inspect Element.
- Tab popup yatim yang gagal load dan tinggal terbuka.

Contohnya, `intercelestial-detector-block` tidak menyentuh mana-mana ads, countdown, captcha, atau butang download. Ia block **satu** URL script yang tugasnya kunci halaman. Page yang tinggal selepas itu ialah page yang sama — cuma tanpa kunci.

## Isi

### Extensions

| Extension | Fungsi | Site |
|-----------|--------|------|
| [`extensions/tab-reaper/`](extensions/tab-reaper/) | Auto-close tab popup yang gagal load (contohnya DNS-blocked ads) dan kembalikan fokus ke page asal. | Semua |
| [`extensions/intercelestial-detector-block/`](extensions/intercelestial-detector-block/) | Block detector anti-adblock/anti-DevTools pada network layer. | `intercelestial.com` |

### Userscripts

| Script | Fungsi | Site |
|--------|--------|------|
| [`userscripts/clk-devtools-unlock.user.js`](userscripts/clk-devtools-unlock.user.js) | Kekalkan interaksi bila anti-DevTools kunci page; popup anti-adblock disekat. | `clksz.com` |

## Kenapa extension, bukan Tampermonkey

1. **Lebih awal** — block pada network layer sebelum JavaScript sampai ke page. Tampermonkey hanya boleh ubah page selepas ia ada.
2. **Tak boleh dilawan** — detector yang tak pernah sampai tak boleh `attachShadow`, spawn watchdog, atau kunci scroll.
3. **Lebih stabil** — nama element random dan obfuscation tak mengganggu rule network.

## Cara pasang extension

1. Buka `brave://extensions`
2. Hidupkan **Developer mode**
3. Klik **Load unpacked**
4. Pilih folder extension (contohnya `extensions/intercelestial-detector-block`)

## Cara pasang userscript

1. Pasang **Tampermonkey**
2. Dashboard → **+**
3. Paste seluruh kandungan fail
4. **Ctrl+S**

## Asal

- **Tab Reaper** — Celeste
- **Intercelestial Detector Block** — Kim
- **CLK Devtools Unlock** — Kim

Untuk web yang sentiasa buat hal. Jangan biar dia menang.
