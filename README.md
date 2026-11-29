# Sapgrain Carousel Studio — Museum-Grade Editorial Publisher

A dedicated editorial content creation system built specifically for the **Sapgrain** art-led creative platform. It transforms raw topics, field research articles, and artist notes into museum-grade social media carousels (LinkedIn multi-page PDFs and Instagram 1080×1350 portrait slides) adhering strictly to the **Sapgrain Design System (v2)**.

---

## 1. Aesthetic & Creative Direction

Sapgrain is an art-led creative company connecting traditional artisans, craft heritage, material culture, and contemplative design. The carousel system feels like an independent art and design publication:
- **Reflective, poetic, and museum-grade**: Avoids generic marketing hype, corporate presentation layouts, and repetitive card designs.
- **Thoughtful typography**: Uses `EB Garamond` for timeless editorial headlines, pull-quotes, and reading prose, `Inter` for crisp UI elements and metadata, and `Caveat` for handwriting annotations, with native support for regional scripts (such as Malayalam).
- **Archival tactile surfaces**: Subtle paper grain texture overlay and wax-seal motif (`#7A1D14`).

---

## 2. Color Tokens Specification

| Token | Hex / Value | Description |
|---|---|---|
| `--sg-sand-1` | `#FBF8F1` | Background Canvas (Warm natural parchment) |
| `--sg-sand-2` | `#F5F0E6` | Elevated Surface (Subtle paper card) |
| `--sg-sand-3` | `#EDE5D3` | Sunken Surface (Aged parchment sections) |
| `--sg-earth-1` | `#1A1612` | Dark Inverted Canvas (Turning point impact) |
| `--sg-earth-2` | `#110E0B` | Deep Sunken Dark |
| `--sg-ink-1` | `#1A1612` | High contrast headings & primary text |
| `--sg-ink-2` | `#3D352D` | Refined reading body prose |
| `--sg-ink-3` | `#6B6055` | Secondary metadata and captions |
| `--sg-ink-4` | `#9A8E80` | Muted eyebrows and numbering counts |
| `--sg-brand` | `#A8541C` | Amber brand accent (CTAs, highlight phrases) |
| `--sg-seal` | `#7A1D14` | Archival wax-seal deep red |
| `--sg-secondary` | `#2D6B5E` | Deep Sage / Teal for verification |

---

## 3. Slide Deck Architecture

Every editorial carousel follows a curated 5 to 7 slide storytelling structure:
1. **Slide 1 [HOOK]**: Provocative editorial hook, eyebrow category, artist/craft name, and regional term.
2. **Slides 2–4 [DEVELOPMENT]**: Alternating between:
   - `Text`: Narrative context & drop cap reading paragraph
   - `Fact`: Bold numerical milestone or historical stat in amber (`#A8541C`)
   - `Quote`: Intimate spoken artist words in EB Garamond italic with wax-seal attribution
3. **Slide 5 or 6 [TURNING POINT]**: A dramatic dark slide (`#1A1612`) representing the philosophy, friction, or timeless truth.
4. **Final Slide [CLOSE / CTA]**: Summary thought, reflection question, and call-to-action pill (*Follow @sapgrain / Read the field archive*).

---

## 4. Predefined Carousel Categories

1. **A. Artist Introductions**: Focuses on individual master artisans (e.g. Rajeev Pulavar, Tholpavakoothu).
2. **B. Storytelling Carousels**: Focuses on material philosophy and craft concepts (e.g. Aranmula sacred metal mirrors).
3. **C. Educational & Discovery**: Focuses on botanical pigments, natural madder root chemistry, and ancestral techniques.
4. **D. Product Features**: Presents Sapgrain Studio collectible objects and limited craft editions.
5. **E. Behind the Scenes**: Documents field expeditions, riverbed clay wedging, and open-pit kiln firings.
6. **F. Promotional & Enquiries**: Communicates masterclasses, artist residency opportunities, and workshops.

---

## 5. Reusable Slide Layout Library

- **Opening Layouts**:
  - `hook` (Editorial Hook with Amber Highlight)
  - `cover_full_image` (Full-Bleed Atmospheric Scrim)
  - `cover_editorial_headline` (Display Headline Monograph)
  - `cover_split` (Balanced Dual Column)
  - `cover_minimal_typography` (Monastic High-Contrast)
  - `cover_numbered` (Oversized Roman/Catalog Numeral)
- **Content & Development Layouts**:
  - `text` (Narrative Context & Lead Reading)
  - `fact` (Numerical Stat / Historical Milestone)
  - `quote` (Spoken Words with Wax-Seal Attribution)
  - `content_image_text` (Archival Photo with Editorial Analysis)
  - `content_split` (Side-by-Side Material & Commentary)
  - `content_full_width_image` (Museum Gallery Presentation)
  - `content_large_text` (High-Impact Pull Narrative)
  - `content_numbered` (Guiding Principles with Catalog Numerals)
  - `content_process_steps` (3-Phase Tactile Craft Progression)
  - `content_artwork_showcase` (Museum Gallery Placard Format)
  - `content_product_feature` (Studio Object & Provenance)
- **Turning Point**:
  - `dark` (Deep Earth Canvas `#1A1612` Luminous Typography)
- **Closing Layouts**:
  - `close` (Closing Reflection & Community Action)
  - `close_artist_cta` (Artist Archive Invitation)
  - `close_explore_cta` (Field Guide & Library Discovery)
  - `close_product_cta` (Numbered Edition Reservation)
  - `close_workshop_cta` (Masterclass Access)
  - `close_brand_imprint` (Quiet Sapgrain Colophon)

---

## 6. Export Engine

- **Single Slide (PNG)**: 1080 × 1350 px, 4:5 portrait ratio, retina crispness.
- **Batch Carousel (ZIP)**: Automatically renders each slide sequentially into a zipped package containing `01_slide.png`, `02_slide.png`, etc.
- **LinkedIn PDF Carousel**: Generates a multi-page portrait PDF document with 1080 × 1350 px pages, ready for immediate LinkedIn document uploads.
- **Project Configuration (JSON)**: Backs up and exports the exact structured JSON schema.

---

## 7. Running the Application

### Development Server
```bash
# In d:\Project-Sapgrain\sapgrain-carosel-system
pnpm install
pnpm dev
```
The studio will launch at `http://localhost:3000`.

### Production Build
```bash
pnpm build
pnpm preview
```

### Accessing via Main Sapgrain Web App
When the main Next.js web application is running, navigate to:
`/admin/carousel`
where the Carousel Studio can be launched in one click or accessed as an embedded studio workspace directly from the Sapgrain Admin sidebar!
