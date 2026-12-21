# Or Olam (אוֹר עוֹלָם) — iPhone & GitHub Pages Setup

A warm, contemplative Jewish worldview companion, Hebrew calendar, weekly Torah portion (*Parasha*) guide, mysticism library, and private spiritual check-in journal—packaged as an installable **Progressive Web App (PWA)** for iPhone and Android.

## 1. Host Free on GitHub Pages (5 minutes)
1. Create a new repository on GitHub (e.g., `or-olam`).
2. Upload every file in this folder (`index.html`, `manifest.json`, `sw.js`, `hero-jerusalem.jpg`, `tree-of-life.jpg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`).
   - *Tip:* You don't need to upload `google_apps_script.gs` to the repo, or you can keep it purely for setup reference.
3. Go to **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: `main` / `/ (root)` → click **Save**.
4. After ~1 minute, GitHub gives you a live link like:
   `https://<your-username>.github.io/or-olam/`

## 2. Install on Mom's iPhone
1. Open the GitHub Pages URL in **Safari** (not Chrome).
2. Tap the **Share** button (square with arrow pointing up).
3. Scroll down and tap **Add to Home Screen**.
4. Keep the name **Or Olam** and tap **Add**.
5. It now sits on her home screen with its own icon, launches full-screen, and caches for offline reading!

## 3. Data Stability & Optional Google Doc Backup
- **Automatic On-Device Storage:** All reflections, bookmarks, and preferences save inside **IndexedDB** (with automatic fallback to `localStorage`) and request **persistent storage** from iOS.
- **One-Tap Backup:** Tap **Sync & Backup** (gear icon) or **Export / Share** anytime to send a `.txt` or `.json` backup via the iPhone Share Sheet to **iCloud Drive (Files)**, **Google Drive**, or **Email**.
- **Optional Auto-Append to Google Docs:**
  1. Create a private Google Doc in her Google account named **Or Olam Reflections**.
  2. Open **Extensions → Apps Script**, paste the contents of `google_apps_script.gs`, and save.
  3. Click **Deploy → New deployment → Web app** (*Execute as:* Me, *Who has access:* Anyone).
  4. Copy the `/exec` URL and paste it inside **Or Olam → Sync & Backup → Google Doc Sync URL**.
  5. Keep that URL private (it stays only on her phone, never inside your GitHub repo). Each saved check-in then appends neatly to her Google Doc automatically.
