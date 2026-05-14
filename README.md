# CHRONO//Y2K — Online Shop

Moderne, single-page Shop-Seite im **Y2K-Stil** für eine kreative Herrenuhr
(Vorlage: Alibaba-Listing einer „Modische kreative Herrenuhr im Y2K-Stil").

## Stack
Reines HTML / CSS / JS — kein Build-Schritt. Einfach `index.html` im Browser
öffnen oder über einen statischen Server ausliefern:

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

## Struktur
```
.
├── index.html   # Markup, Sektionen, semantische Slots
├── styles.css   # Y2K-Look (Chrome, Acid-Green, Pixel-Font, Grid-BG)
├── app.js       # Quantity-Stepper, Variant-Swatches, Cart-Toast, Live-LCD
└── assets/      # (optional) hier Bilder & Video ablegen
```

## Slots für KI-Generierte Medien

In dieser Session konnten die Bilder und das Video **nicht** generiert werden:
- Higgsfield-Workspace hat nur noch **1 Credit** (Starter-Plan).
- „GPT Image 2" ist im Server nicht verfügbar — als Ersatz war
  **Nano Banana Pro** (Google, 4K) vorgesehen.
- **Seedance 2.0** war für das Produktvideo vorgesehen.

Die Seite enthält bereits passende Slots. Sobald Credits aufgeladen sind
(oder du eigene Fotos hast), ersetze nur die folgenden Stellen:

| Slot (data-slot)   | Datei in `assets/`                | Verwendung               |
|--------------------|-----------------------------------|--------------------------|
| `hero-image`       | `assets/hero.jpg` (16:9, 4K)      | Hero rechts              |
| `product-video`    | `assets/chrono-y2k.mp4`           | Produkt-Sektion (Video)  |
| `gallery-1` … `-6` | `assets/g1.jpg` … `g6.jpg` (4:5)  | Galerie-Kacheln          |

### So tauschst du den Hero aus
In `index.html` den `<svg>`-Block in `.watch-stage[data-slot="hero-image"]`
ersetzen durch:
```html
<img src="assets/hero.jpg" alt="CHRONO//Y2K" />
```

### So tauschst du das Video aus
In `.video-frame[data-slot="product-video"]` einfach die kommentierte
`<source>`-Zeile aktivieren und `.video-fallback` entfernen.

### So tauschst du Galerie-Kacheln aus
Pro `.g-N` einfach `background-image: url("assets/gN.jpg");` in `styles.css`
ergänzen (überschreibt den Gradient).

## Empfohlene Prompts (für später)

**Nano Banana Pro – Hero (16:9, 4K):**
> Hero product photograph of a chrome rectangular Y2K-style men's wristwatch
> with green LCD digital display, milanese mesh strap, futuristic late-90s
> aesthetic, floating on a dark gradient background with subtle reflections,
> cinematic studio lighting, ultra-sharp 4K product photography.

**Seedance 2.0 – Produktvideo (9:16 oder 4:5, 8s):**
> Slow 360° turntable of a chrome rectangular Y2K digital wristwatch with
> green LCD glowing „12:00 31•12•1999", milanese mesh strap, dark studio
> background with cyan and magenta rim light, cinematic, high detail.

## Anpassen
- Marke & Preise: in `index.html` direkt im Markup.
- Farben: CSS-Variablen oben in `styles.css` (`--acid`, `--pink`, `--gold` …).
- Live-LCD: `app.js` aktualisiert die Uhrzeit im SVG-Watch jede Sekunde.
