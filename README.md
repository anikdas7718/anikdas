# ANIK HELP ZONE — Smart Image, Signature, Passport & PDF Studio

A fast, free, bilingual (**English / বাংলা**), navy-blue glossy glassmorphism web toolkit for image processing, exam form preparation, passport photos, background removal, and PDF conversion.

All core tools run **100% locally in your browser** — no server uploads, no watermarks, no sign-up required.

## Core Tools (10)
1. **Exact KB Image Compressor** — Compress precisely to 20KB, 50KB, 100KB, 200KB, or custom KB with binary-search quality control & DPI headers.
2. **Photo Size Increaser (KB)** — Increase file size cleanly to exact minimum KB using valid JPEG `COM` / PNG `tEXt` markers.
3. **Image Resizer & DPI Tool** — Resize in `px`, `cm`, `mm`, or `in` with aspect-ratio lock & real 200/300 DPI metadata.
4. **Crop, Rotate & Signature Resizer** — Interactive crop box, rotate/flip, SSC/UPSC/IBPS/RRB/WBCS presets & ink cleaner.
5. **Merge Photo & Signature** — Combine photo + signature with border, Name & Date strip, and target KB.
6. **Image Format Converter** — JPG, PNG, WebP + offline HEIC/HEIF decode.
7. **Passport Photo Maker Studio (4-Step Wizard)** — `Size` → `Crop & Color` (Brightness, Saturate, Contrast, Warmth) → `Background` (Official PhotoRoom / remove.bg API, free MediaPipe Portrait AI, offline multi-color remover & Erase/Restore brush + Name/Date) → `Download` (Single + A4 / 3-A4 Strip / 4×6 / Custom printable sheets).
8. **AI Background Remover** — Standalone cutout tool with Smart Instant offline mode, Erase/Pick controls, optional Google MediaPipe AI, and official PhotoRoom / remove.bg API support.
9. **Images ↔ PDF Tools** — Reorderable multi-image to PDF & PDF to JPG/PNG with ZIP export.
10. **Bulk Resize, Compress & Convert** — Batch process dozens of images at once with one-click ZIP export.

## Optional Live Setup
- **Language:** Built-in `EN | বাংলা` toggle in the navbar (saved in `localStorage`).
- **SEO & AdSense:** Edit `js/config.js`, `robots.txt`, `sitemap.xml`, and uncomment the AdSense script in `index.html`.
- **Studio-Grade BG Removal (Live Site):** Deploy `cloudflare-worker-proxy.js` on Cloudflare Workers with your official `PHOTOROOM_API_KEY` (from `photoroom.com/api`) or `REMOVEBG_API_KEY`, then set `bgRemoval.proxyUrl` in `js/config.js`. Never commit private API keys to a public repo!

## Free Hosting
Push this folder to GitHub and enable **GitHub Pages** (Settings → Pages → Deploy from `main` branch `/ (root)`), or drag-and-drop onto **Netlify Drop**, **Vercel**, or **Cloudflare Pages**.
