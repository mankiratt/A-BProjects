# A&B Projects — Photo Assets Needed

Replace the placeholder images below with real photos. All images go in `assets/images/`.
All gallery images go in `assets/images/gallery/`.

## Hero & Branding

| Filename | Size | Description |
|---|---|---|
| `hero-bg.jpg` | 1920×1080 | Dark dramatic interior or construction texture for hero background |
| `ute-photo.jpg` | 1200×800 | Branded A&B Projects work ute — use in About section or hero |

## Team Portraits

| Filename | Size | Description |
|---|---|---|
| `anthony-headshot.jpg` | 400×400 | Anthony Inglis portrait — square crop, professional |
| `baden-headshot.jpg` | 400×400 | Baden Smith portrait — square crop, professional |

**To update team photos:** Replace the `src` values in the `.team-photo img` tags in `index.html`.
The current placeholders are `https://placehold.co/160x160/...`.

## Gallery — Kitchens

| Filename | Suggested Size | Description |
|---|---|---|
| `gallery/kitchen-01.jpg` | 800×1200 | Kitchen renovation — portrait orientation |
| `gallery/kitchen-02.jpg` | 1200×800 | Kitchen renovation — landscape orientation |
| `gallery/kitchen-03.jpg` | 800×1200 | Kitchen renovation — portrait orientation |
| `gallery/kitchen-04.jpg` | 1000×1000 | Kitchen renovation — square |
| `gallery/kitchen-05.jpg` | 800×1200 | Kitchen renovation — portrait orientation |
| `gallery/kitchen-06.jpg` | 1200×800 | Kitchen renovation — landscape orientation |

## Gallery — Bathrooms

| Filename | Suggested Size | Description |
|---|---|---|
| `gallery/bathroom-01.jpg` | 800×1200 | Bathroom renovation — portrait |
| `gallery/bathroom-02.jpg` | 1000×1000 | Bathroom renovation — square |
| `gallery/bathroom-03.jpg` | 1200×800 | Bathroom renovation — landscape |
| `gallery/bathroom-04.jpg` | 800×1200 | Bathroom renovation — portrait |
| `gallery/bathroom-05.jpg` | 1000×1000 | Bathroom renovation — square |
| `gallery/bathroom-06.jpg` | 1200×800 | Bathroom renovation — landscape |

## Gallery — Cabinetry

| Filename | Suggested Size | Description |
|---|---|---|
| `gallery/cabinet-01.jpg` | 800×1200 | Custom cabinetry — portrait |
| `gallery/cabinet-02.jpg` | 1200×800 | Custom cabinetry — landscape |
| `gallery/cabinet-03.jpg` | 800×1200 | Custom cabinetry — portrait |
| `gallery/cabinet-04.jpg` | 1000×1000 | Custom cabinetry — square |

## Gallery — Carpentry

| Filename | Suggested Size | Description |
|---|---|---|
| `gallery/carpentry-01.jpg` | 1200×800 | Carpentry work — landscape |
| `gallery/carpentry-02.jpg` | 800×1200 | Carpentry work — portrait |
| `gallery/carpentry-03.jpg` | 1000×1000 | Carpentry work — square |
| `gallery/carpentry-04.jpg` | 1200×800 | Carpentry work — landscape |

## Gallery — Shopfitting

| Filename | Suggested Size | Description |
|---|---|---|
| `gallery/shopfit-01.jpg` | 800×1200 | Shopfitting — portrait |
| `gallery/shopfit-02.jpg` | 1200×800 | Shopfitting — landscape |
| `gallery/shopfit-03.jpg` | 1000×1000 | Shopfitting — square |
| `gallery/shopfit-04.jpg` | 800×1200 | Shopfitting — portrait |

## Gallery — Wardrobes & Laundry

| Filename | Suggested Size | Description |
|---|---|---|
| `gallery/wardrobe-01.jpg` | 1200×800 | Wardrobe or laundry fitout — landscape |
| `gallery/wardrobe-02.jpg` | 800×1200 | Wardrobe or laundry fitout — portrait |

## Swapping out a placeholder

1. Put the photo file in `assets/images/` (or `assets/images/gallery/` for gallery items)
2. In `index.html`, find the `<img>` tag with the matching `placehold.co` URL
3. Replace the `src` with: `assets/images/gallery/kitchen-01.jpg` (etc.)
4. Update the `alt` attribute with a meaningful description

## Image Optimisation Tips

- Use `.jpg` or `.webp` for photos (WebP is smaller, all modern browsers support it)
- Compress images with [Squoosh](https://squoosh.app) or [TinyJPG](https://tinyjpg.com)
- Keep hero/background images under 400KB
- Gallery thumbs: aim for under 150KB each
- The site uses `loading="lazy"` on all gallery images automatically
