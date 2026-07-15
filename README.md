# ScanSavvy — Academic Project Page

CVPR-style GitHub project page for **ScanSavvy** (retail product scanner with on-device MobileNetV2 transfer learning).

## Folder location

```
C:\Users\hp\Desktop\scansavvy-project-page\
```

This folder is separate from the main `mobilescanner` app repository.

## Preview locally

Open `index.html` in your browser, or run a simple server:

```bash
# Python
python -m http.server 8080

# Then visit http://localhost:8080
```

## Add your demo video

**Option A — Local video (GitHub Pages)**

1. Record a screen capture of the ScanSavvy app in action.
2. Save it as `assets/videos/demo.mp4`.
3. Refresh the page — the video will appear automatically.

**Option B — YouTube embed**

In `index.html`, replace the video placeholder block with:

```html
<iframe
  width="100%"
  height="100%"
  src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
  title="ScanSavvy Demo"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowfullscreen
  style="position:absolute;inset:0;width:100%;height:100%;"
></iframe>
```

## Publish on GitHub Pages

### 1. Create a new repository

On GitHub, create a repo named e.g. `scansavvy-project-page` or `infobloom-smartlearn.github.io`.

### 2. Push this folder

```bash
cd C:\Users\hp\Desktop\scansavvy-project-page
git init
git add .
git commit -m "Add ScanSavvy academic project page"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/scansavvy-project-page.git
git push -u origin main
```

### 3. Enable GitHub Pages

1. Go to **Settings → Pages**
2. Source: **Deploy from branch**
3. Branch: `main` / folder: `/ (root)`
4. Save

Your page will be live at:

```
https://YOUR_USERNAME.github.io/scansavvy-project-page/
```

## Customize before publishing

| Item | File | What to change |
|------|------|----------------|
| Author names & affiliations | `index.html` | `.authors` and `.affiliations` sections |
| Paper PDF link | `index.html` | `#paper` section — replace "Coming Soon" button |
| GitHub repo URL | `index.html` | All code links point to `github.com/Tbada/Scan_Savvy` |
| BibTeX citation | `index.html` | `#bibtex` block |
| Demo video | `assets/videos/demo.mp4` or YouTube embed | See above |
| Metrics / results | `index.html` | Results table if you retrain models |

## Contents

- `index.html` — Main project page
- `css/style.css` — Academic styling
- `js/main.js` — Video auto-detect & BibTeX copy
- `assets/images/logo.png` — App logo
- `assets/images/samples/` — Demo product photos
- `assets/videos/` — Place your `demo.mp4` here
- `assets/data/comparison.csv` — Raw benchmark data

## Attribution

Dataset from [Open Food Facts](https://world.openfoodfacts.org/) (ODbL / CC-BY-SA).
