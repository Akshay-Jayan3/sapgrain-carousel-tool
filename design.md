# SAPGRAIN CAROUSEL STUDIO — DESIGN SYSTEM
*An Art-Led Editorial Publication System for Social Media & Field Archives*
*Version 2.0 · Comprehensive Editorial Specification*

---

## 1. BRAND IDENTITY & CREATIVE DIRECTION

### 1.1 The Ecosystem
Sapgrain is an art-led creative ecosystem connecting artists, creative practices, ideas, products, and experiences. 

It is neither a conventional commercial brand nor an academic repository. The Carousel Studio functions as the publication arm of this ecosystem, translating complex artistic practices, living material culture, contemporary exhibitions, design thinking, and collaborative products into thoughtful, scroll-stopping social media carousels.

### 1.2 Editorial Scope
The studio communicates across eight core editorial facets:
1. **Artists & Creative Identities**: Profiling contemporary and traditional practitioners, studio spaces, and personal creative journeys.
2. **Contemporary & Traditional Art Practices**: Exploring the continuum between ancient techniques (e.g., natural dyes, bell-metal casting) and contemporary gallery installations.
3. **Materials, Techniques & Processes**: Revealing the alchemy of natural pigments, clay, wood, paper, textiles, and physical making.
4. **Art, Design & Visual Culture**: Critical observations, essays, historical insights, and contemporary cultural dialogues.
5. **Creative Ideas, Observations & Perspectives**: Conceptual essays, creative friction, contemplation, and philosophical turning points.
6. **Artist-Led Products & Collaborations**: Explaining the thinking, prototyping, craftsmanship, and availability of collaborative physical objects.
7. **Workshops, Experiences & Creative Experimentation**: Inviting audiences to engage directly with master practitioners, field trips, and studio sessions.
8. **Art & Technology**: Investigating the intersection of organic material culture with digital tools, interactive media, and modern fabrication.

### 1.3 Core Visual Character: The Editorial Publication
Every Sapgrain carousel should feel like an independent art and design publication (such as an exhibition monograph, an architectural dispatch, or a curated cultural review):
- **Art-Led & Considered**: Visual pacing that respects the artwork and gives ideas breathing room.
- **Thoughtful Typographic Balance**: Humanist serif headlines paired with modern UI clarity and subtle hand annotations.
- **Vibrant Without Chaos**: High-contrast, intentional accent colors that illuminate ideas rather than decorate them gratuitously.
- **Warm & Tactile**: Organic surfaces, paper grains, and architectural drafting grids when relevant to the narrative.
- **Contemporary but Timeless**: Avoids both retro kitsch and trendy, fleeting social media gimmicks.

### 1.4 What to Avoid
- **Generic Social Media Templates**: Cluttered gradient cards, rounded neon containers, corporate infographics, stock iconography, or marketing hype.
- **Fashion-Brand Aesthetics**: Ultra-high-contrast Didone serifs (e.g., Playfair Display, Bodoni) that evoke luxury perfume or runway magazines rather than material culture and art.
- **Corporate Presentation Decks**: Rigid bullet-point cards, business slide headers, and sterile corporate quarterly report layouts.
- **Compulsory Uniformity**: Enforcing the exact same colors, stamps, background grids, and slide counts across every single project regardless of subject matter.

---

## 2. DESIGN FOUNDATIONS

### 2.1 Intentional Visual Hierarchy
Every slide must have **one dominant visual or conceptual priority**:
- If an artwork or photograph is the hero, text retreats to a supporting caption or concise heading.
- If a provocation or quote is the hero, typography expands to fill the spatial volume, and imagery is omitted or minimized.
- Never force an image and a lengthy paragraph to compete for equal optical weight on the same slide.

### 2.2 Form Follows Content
The layout, palette, and typography style of each carousel should emerge directly from the story being told:
- A contemporary gallery show calls for electric color, modern sans accents, and full-bleed imagery.
- A deep dive into ancient bell-metal mirrors calls for warm parchment, contemplative serif typography, and detailed macro crops.
- A studio ideation method calls for blueprint grids, tactile memo cards, and marker annotations.

### 2.3 Optical Balance & Spacing
- **Generous Margins**: Content must never press against the edges of the canvas. Generous whitespace creates dignity and museum-grade luxury.
- **Rhythm Over Uniformity**: Alternating between full-bleed imagery, typographic statements, structured comparisons, and spacious pull-quotes keeps the reader engaged across 5 to 10 slides.
- **Purposeful Decoration**: Decorative elements (seals, stamps, grids, highlighters) are tools in a toolkit—never compulsory watermarks. If an element does not clarify or elevate the core thought, remove it.

---

## 3. COLOR SYSTEM

The Sapgrain color system provides an expressive, accessible palette organized into four functional tiers. Accent colors are chosen to fit the specific artwork, photography, and subject matter—never assigned as rigid, immutable category uniforms.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                            SAPGRAIN PALETTE ARCHITECTURE                    │
│                                                                             │
│  [ CORE BRAND ]      #293BAE · Electric Cobalt (Primary brand verification) │
│                                                                             │
│  [ SURFACES ]        #FBF8F1 · Sand-1 (Parchment)   #F5F0E6 · Sand-2 (Card) │
│                      #EDE5D3 · Sand-3 (Ochre)       #1A1612 · Earth-1 (Dark)│
│                      #1B110B · Espresso             #0A58F6 · Blueprint Grid│
│                                                                             │
│  [ ACCENTS ]         #E96842 · Vermilion            #FF2E93 · Magenta       │
│                      #B9A1D5 · Soft Violet          #C5D65B · Pigment Lime  │
│                      #F3EFAE · Canvas Yellow        #FFD600 · Canary Yellow │
│                      #526B68 · Mineral Slate        #3D5A2A · Sap Green     │
│                      #7A1D14 · Terracotta Seal                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 3.1 Core Brand Accent
- **Electric Cobalt (`--sg-brand: #293BAE`)**: The primary brand signifier. Used for brand CTAs, active slide pagination dots, primary highlight moments, and verified publication badges.

### 3.2 Neutral & Editorial Surfaces (Light)
- **Sand-1 Canvas (`--sg-sand-1: #FBF8F1`)**: Warm natural parchment. The baseline light canvas for reading and editorial essays.
- **Sand-2 Elevated (`--sg-sand-2: #F5F0E6`)**: Subtle paper card tone for nested containers, quote cards, and narrative blocks.
- **Sand-3 Sunken (`--sg-sand-3: #EDE5D3`)**: Muted ochre for archival notes, historical dates, and material samples.

### 3.3 Dark & Atmospheric Surfaces
- **Earth-1 (`--sg-earth-1: #1A1612`)**: Gallery deep black. Used for high-impact hooks, turning points, and dramatic contrast slides.
- **Renaissance Espresso (`--sg-espresso: #1B110B`)**: Deep chocolate canvas inspired by museum archives and Renaissance oil grounds.
- **Klein Blueprint (`--sg-blueprint: #0A58F6`)**: Electric drafting blue with subtle grid lines, reserved for studio ideation, methods, and process content.

### 3.4 Expressive Content Accents (Contextual Toolkit)
Select 1 to 2 accents per carousel based on the photography and emotional tone:
- **Warm Vermilion (`--sg-vermilion: #E96842`)**: Craft discoveries, warm pull-quotes, pigment callouts, and attention stamps.
- **Electric Magenta (`--sg-magenta: #FF2E93`)**: Contemporary art hooks, gallery shows, and energetic modern statements.
- **Soft Violet (`--sg-violet: #B9A1D5`) / Lavender (`#EDE5F4`)**: Philosophy, contemplative quotes, and reflective essays.
- **Pigment Lime (`--sg-lime: #C5D65B`) / Wash (`#EFF3D3`)**: Material experiments, fresh technique tags, and new arrivals.
- **Canvas Yellow (`--sg-yellow: #F3EFAE`) / Canary (`#FFD600`)**: Studio notes, ideation memos, and blueprint callouts.
- **Mineral Slate (`--sg-mineral: #526B68`)**: Historical dates, geographical locations, and geological material notes.
- **Sap Green (`--sg-sap: #3D5A2A`)**: Botanical dyes, sustainability, and organic material processes.
- **Terracotta Seal (`--sg-seal: #7A1D14`)**: Artisan stamps, master craft certifications, and closing seals.

### 3.5 Contrast & Relative Luminance Standards
To maintain WCAG 2.1 AA/AAA compliance on social feeds, text color against any accent or surface is determined by relative luminance:

$$L = 0.2126 \cdot R + 0.7152 \cdot G + 0.0722 \cdot B$$

where $R, G, B$ are gamma-expanded color channel values.

- **High-Luminance Backgrounds ($L > 0.42$)**: (e.g., Canary Yellow `#FFD600`, Pigment Lime `#C5D65B`, Canvas Yellow `#F3EFAE`, Sand-1 `#FBF8F1`): **Text MUST be Deep Ink `#1A1612`**. White text on these backgrounds is strictly prohibited.
- **Low-Luminance Backgrounds ($L \le 0.42$)**: (e.g., Cobalt `#293BAE`, Magenta `#FF2E93`, Earth-1 `#1A1612`, Espresso `#1B110B`, Blueprint `#0A58F6`): **Text MUST be Pure White `#FFFFFF`** or translucent white (`rgba(255, 255, 255, 0.85)`).
- **Text on Photography**: Direct text over photos without scrims is prohibited. Any text over photography must have either a dedicated gradient scrim, a glass placard (`backdrop-blur-md`), or a solid matting card.

---

## 4. TYPOGRAPHY SYSTEM

Sapgrain's typography reflects human craftsmanship, literary dignity, and crisp modern readability. `EB Garamond` is the sole humanist serif across headlines and narrative prose; `Playfair Display` is eliminated to avoid fashion-magazine clichés.

### 4.1 Typeface Families
1. **Editorial Serif (`EB Garamond`)**:
   - The primary voice of Sapgrain. Based on the 1592 specimens of Claude Garamont.
   - Used for display headlines, editorial titles, poetic pull-quotes, and long-form narrative prose.
   - Loaded weights: 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold), 800 (ExtraBold), with true italics.
2. **Modern UI Sans (`Inter`)**:
   - The neutral, functional counterpoint.
   - Used for publication mastheads, eyebrow metadata, numerical milestones, pill CTAs, captions, and footer links.
   - Loaded weights: 400, 500, 600, 700, 900 Black (with tabular numbers `tnum`).
3. **Artist Handwriting (`Caveat`)**:
   - Reserved for personal artist annotations, studio margin notes, and intimate handwritten thoughts.
   - Used sparingly as an accent—never for core explanatory copy.
4. **Regional Scripts (`Noto Sans Malayalam`, Tamil, Devanagari)**:
   - Used for authentic indigenous craft terms, traditional Sanskrit/regional verse, and master artisan designations.

### 4.2 Flexible Modular Scale (1080 × 1350 px Canvas)

| Typographic Role | Recommended Family | Size Range | Weight | Line Height | Tracking | Case |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Publication Masthead** | `EB Garamond` | 18px–20px | 700–800 | 1.0 | +0.20em | UPPERCASE |
| **Eyebrow / Metadata Tag** | `Inter` (font-ui) | 12px–14px | 600–700 | 1.0 | +0.25em | UPPERCASE |
| **Display Hero Hook** | `EB Garamond` / `Inter` | 68px–92px | 700 / 900 | 1.06–1.12 | -0.02em | Sentence / Title |
| **Editorial Heading** | `EB Garamond` | 48px–64px | 600–700 | 1.12–1.18 | -0.01em | Title Case |
| **Pull-Quote** | `EB Garamond Italic`| 52px–68px | 400–500 | 1.16–1.22 | -0.01em | Sentence Case |
| **Numerical Milestone** | `Inter` (tnum) | 84px–112px| 900 Black | 1.0 | -0.04em | Numerals |
| **Narrative Body Prose** | `EB Garamond` / `Inter` | 24px–30px | 400 | 1.60–1.70 | Normal | Sentence Case |
| **Pill Action CTA** | `Inter` (font-ui) | 20px–22px | 700 Bold | 1.0 | Normal | Sentence Case |
| **Archival Caption** | `Inter` (font-ui) | 12px–14px | 500–600 | 1.25 | +0.08em | Mixed / Upper |
| **Slide Pagination** | `Inter` (tnum) | 13px–15px | 600–700 | 1.0 | +0.10em | Numbers |

### 4.3 Typographic Rules
- **Sentence Case Over Monospace in Buttons**: Never set primary action buttons in microscopic all-caps monospace. Sentence case preserves word silhouettes and boosts reading speed by 300%.
- **Optimal Line Length**: Narrative text should never exceed 45 to 55 characters per line (8 to 12 words per line) on a 1080px canvas.
- **Selective Metadata**: Do not force an eyebrow tag, caption, and masthead onto every slide. If a slide features a single provocative quote, let it breathe without peripheral metadata clutter.

---

## 5. VISUAL LANGUAGE & SIGNATURE TOOLKIT

Recognition comes from a coherent visual voice, not from mechanically pasting the same decorative badges onto every frame. The signature elements below form an **optional toolkit** applied when contextually justified.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    THE SIGNATURE BRAND TOOLKIT (USE INTENTIONALLY)          │
│                                                                             │
│  [ALWAYS CONSISTENT]                                                        │
│  • Recognizable Sapgrain masthead (Header)                                 │
│  • Considered typography (EB Garamond + Inter)                              │
│  • Clean 64px spatial margins & 1080x1350 canvas proportion                 │
│  • Subtle pagination progress dots                                          │
│                                                                             │
│  [OPTIONAL / CONTEXTUAL]                                                    │
│  • Regional Craft Glyph     → Only when honoring native geography/lineage   │
│  • Keyword Glow Highlight   → When spotlighting 1-3 core tension words      │
│  • Terracotta Wax Seal      → On closing master verification & monographs   │
│  • Blueprint Grid           → For ideation, design thinking, studio process │
│  • Paper Grain Texture      → On warm tactile parchment slides              │
│  • Archival Matting         → For museum artwork framing & placards         │
│  • Mixed-Case Pill CTA      → When a direct action/swipe guide is required  │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 5.1 Consistent Brand Elements (Present on Most Slides)
1. **The Publication Masthead**: The discrete `SAPGRAIN` header anchor paired with the slide's category or pillar tag.
2. **Slide Numbering (`01 / 07`)**: Monospace or tabular numerals providing visual progression.
3. **Pagination Dot Rail**: A subtle footer dot track indicating slide progress and swipe affordance.

### 5.2 Optional Contextual Elements (Selectively Applied)
1. **Regional Craft Glyph**: Include the native script badge (e.g. Malayalam `തോൽപ്പാവക്കൂത്ത്`, Tamil `களம்கാരി`) only when documenting indigenous artisans or geographic traditions.
2. **Keyword Glow Highlight (`<HighlightText />`)**: Spotlights **1 to 3 pivotal words** in an accent color. Never highlight entire sentences.
3. **Terracotta Wax Seal (`<WaxSeal />`)**: A rich crimson `#7A1D14` embossed seal used on monograph covers, authentic master quotes, and closing profile slides. Omit from contemporary exhibition or rapid storytelling decks.
4. **Blueprint Grid (`bg-blueprint-grid`)**: 44px drafting lines on electric blue `#0A58F6` used exclusively for studio process, workshop notes, and design-thinking breakdowns.
5. **Paper Grain Texture (`paper-grain`)**: Monochromatic organic noise applied to light sand canvases to simulate tactile cotton rag paper. Omit from clean digital or contemporary photo slides.
6. **Archival Image Matting**: Surrounds curated specimens with a white border, subtle drop shadow, and catalog metadata tag.
7. **Tactile Pill Buttons (`<PillButton />`)**: High-contrast, mixed-case action buttons with directional vectors (`Swipe through the walls →`, `What's the idea? →`, `asign.art ↗`).

---

## 6. COMPOSITION & LAYOUT PRINCIPLES

### 6.1 Canvas Dimensions & Safe Zones
- **Canvas Resolution**: `1080 × 1350 px` (4:5 vertical portrait aspect ratio).
- **Top Safe Zone (120px)**: The top 120px is reserved for the publication masthead and metadata. Keep primary headlines below $y = 140\text{px}$ to prevent obstruction by Instagram's native UI header.
- **Bottom Safe Zone (160px)**: The bottom 160px is reserved for pagination dots and footer links. Keep vital headline copy above $y = 1190\text{px}$.
- **Side Margins**: Standard inner padding is `p-16` (64px) on both left and right edges. Never bleed text closer than 48px to the canvas edge.

### 6.2 Structural Grids
1. **Single-Column Editorial**: Centered or left-aligned typography with generous vertical breathing room. Ideal for pull-quotes, hooks, and opening statements.
2. **Two-Column Split (50/50)**: One column holds a portrait photograph frame; the other column holds headline, prose, and action button.
3. **Vertical Division (60/40)**: Top 60% contains a curated archival photograph; bottom 40% holds headline and analytical commentary.
4. **Floating Museum Placard**: Dark espresso canvas containing a floating white card (mockup or catalog card) anchored by left-hand explanatory prose.
5. **Three-Column Process Grid**: Used for step-by-step methodologies (Step 01, Step 02, Step 03) across the lower canvas.

### 6.3 Photography Placement & Scrim Mechanics
- **Full-Bleed Cover Photos**: The photograph fills the full `1080 × 1350` canvas (`absolute inset-0`). Must incorporate:
  - Top Scrim: `h-48 bg-gradient-to-b from-[#0E0C0A]/95 via-[#0E0C0A]/60 to-transparent` to protect the white masthead.
  - Bottom Scrim: `h-[760px] bg-gradient-to-t from-[#0E0C0A] via-[#0E0C0A]/85 to-transparent` to protect headlines, body prose, and CTA buttons.
- **Framed Photography**: Contained within rounded rectangular frames (`rounded-xl` or `rounded-2xl`, 12px–20px radius) with a 1px border rule (`rgba(26, 22, 18, 0.08)`) and subtle drop shadow.
- **Focal Point Alignment**: All framed images must respect user-defined `focalX` and `focalY` coordinates so key visual subjects are never awkwardly cropped.

---

## 7. REUSABLE SLIDE LAYOUT LIBRARY

A carousel should use only the slides necessary to communicate its idea. Do not force filler slides into a deck. The studio provides a modular library of 28 composition types across four phases:

### 7.1 Opening Layouts
1. **Full-Image Cover (`cover_full_image`)**: Full-bleed photograph with dual scrims and bottom publication headline.
2. **Bold High-Voltage Hook (`bold_typography_hook`)**: Scroll-stopping chunky typography with vivid keyword glow and pill CTA.
3. **Editorial Hook & Image (`hook`)**: Headline, introductory body text, framed portrait image, and discovery pill.
4. **Editorial Headline Cover (`cover_editorial_headline`)**: Large display title with publication wax seal and archival photo frame.
5. **Split Image & Headline (`cover_split`)**: Balanced dual columns pairing portrait photography with bold title.
6. **Minimal Typographic Opening (`cover_minimal_typography`)**: Pure high-contrast typography focus with minimal ornament.
7. **Numbered Opening (`cover_numbered`)**: Large catalog numeral anchored with headline and image.

### 7.2 Content & Development Layouts
8. **Image with Supporting Text (`content_image_text`)**: Prominent image frame (520px) with narrative commentary below.
9. **Split Image & Text (`content_split`)**: Balanced 50/50 comparison comparing material photo and critical text.
10. **Full-Bleed Gallery (`content_full_width_image`)**: Visual hero photograph with floating frosted-glass caption card.
11. **Artwork Spotlight (`content_artwork_showcase`)**: Museum-matted artwork frame with title, medium, and year tags.
12. **Product Feature (`content_product_feature`)**: Object photography focus with material specifications and inquiry CTA.
13. **Narrative Context (`text`)**: Editorial prose with drop-cap styling and optional supporting photo.
14. **Stat / Historical Milestone (`fact`)**: Oversized numeral (88px+) with metric label and explanatory context.
15. **Spoken Words / Perspective (`quote`)**: Intimate artist words in italic Garamond with attribution and wax seal.
16. **Electric Pull-Quote (`electric_quote`)**: Contemporary quotation with glowing phrase highlights and curator pill.
17. **Floating Gallery Card (`gallery_floating_card`)**: Rich dark espresso canvas with floating museum placard.
18. **Sticky Note / Studio Memo (`sticky_memo`)**: Tactile yellow Post-it notes on blueprint grid for design thinking.
19. **Numbered Principles (`content_numbered`)**: Sequential points anchored with oversized numerals.
20. **Process / Methodology Steps (`content_process_steps`)**: Three-stage horizontal breakdown (e.g., 01 Harvest, 02 Shape, 03 Fire).
21. **Large Editorial Pull (`content_large_text`)**: High-impact editorial pull-narrative designed for resonant key messages.

### 7.3 Turning Point Layouts
22. **Inverted Canvas Turning Point (`dark`)**: Dramatic shift from light canvas to deep black `#1A1612` representing the philosophical friction or central lesson of the story.

### 7.4 Closing & Action Layouts
23. **Editorial Close (`close`)**: Thoughtful summary question, wax seal, and primary exploration action button.
24. **Artist Profile Direction (`close_artist_cta`)**: Points audiences to discover the featured artist's full archive on Sapgrain.
25. **Explore Field Archive (`close_explore_cta`)**: Directs audiences to the digital monograph on sapgrain.com.
26. **Product Inquiry CTA (`close_product_cta`)**: Editions, batch availability, and studio inquiry links.
27. **Workshop Information (`close_workshop_cta`)**: Dates, location, participant guidelines, and registration CTA.
28. **Brand Imprint (`close_brand_imprint`)**: Minimalist publication colophon and social community invitation.

---

## 8. CONTENT-SPECIFIC DESIGN SYSTEMS

The six Sapgrain categories require distinct editorial treatments. Avoid making all categories look identical.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    CONTENT CATEGORY COMPOSITION MATRIX                      │
│                                                                             │
│  1. ARTIST INTRODUCTIONS   → Artwork-led · Studio portraits · Quotes        │
│  2. STORYTELLING           → High-voltage hook · Narrative rhythm · Dark    │
│  3. EDUCATIONAL / DISCOVERY→ Numbered steps · Micro-facts · Materials       │
│  4. PRODUCT FEATURES       → Object hero · Tactile details · Studio context │
│  5. BEHIND THE SCENES      → Workshop notes · Blueprint grid · Raw photos   │
│  6. PROMOTIONS & ENQUIRIES → Clear dates · Who it's for · Frictionless CTA  │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 8.1 Category A: Artist Introductions
- **Objective**: Introduce artists as individuals with distinctive creative identities, practices, perspectives, and bodies of work.
- **Tone**: Reverent, intimate, contemporary, giving the artist's voice room to lead.
- **Recommended Sequence (4 to 7 slides)**:
  1. *Opening*: Full-bleed portrait of the artist in their studio (`cover_full_image`) or bold hook (`hook`).
  2. *The Practice*: Editorial split pairing the artist's medium with narrative context (`cover_split` or `content_image_text`).
  3. *In Their Own Words*: Intimate pull-quote slide in italic Garamond (`quote` or `electric_quote`).
  4. *Artwork Spotlight*: Framed museum-matted specimen with title, medium, and year (`content_artwork_showcase`).
  5. *Closing*: Artist profile direction (`close_artist_cta`) with wax seal and portfolio link.
- **Visual Palette**: Sand-1 parchment, warm vermilion or cobalt accents; avoid neon colors that clash with artwork.

### 8.2 Category B: Storytelling Carousels
- **Objective**: Communicate a cultural observation, creative perspective, or conceptual story through visual and written progression.
- **Tone**: Intriguing, provocative, philosophical, cinematic.
- **Recommended Sequence (5 to 8 slides)**:
  1. *Opening*: Bold high-voltage hook (`bold_typography_hook`) or provocative question.
  2. *Context*: Narrative text establishing the premise (`text`).
  3. *Visual Anchor*: Large photographic evidence (`content_full_width_image`).
  4. *The Shift / Turning Point*: Inverted dark slide (`dark`) exploring the underlying philosophical tension.
  5. *Closing Thought*: Resonant closing statement and discussion prompt (`close`).
- **Visual Palette**: High contrast (Sand-1 transitioning to Earth-1 or Espresso); vibrant keyword glow (`#FF2E93` or `#293BAE`).

### 8.3 Category C: Educational & Discovery Content
- **Objective**: Help audiences discover artistic techniques, material alchemy, historical pigments, and creative processes.
- **Tone**: Analytical, fascinating, authoritative, structured.
- **Recommended Sequence (5 to 7 slides)**:
  1. *Opening*: Intriguing hook or question (`cover_editorial_headline` or `hook`).
  2. *The Material / History*: Narrative context detailing origins (`text`).
  3. *The Data / Fact*: Oversized milestone stat (`fact`) (e.g. `400+ Years`, `52 Days`).
  4. *Methodology*: Three-stage process breakdown (`content_process_steps`).
  5. *Closing*: Invitation to explore the field archive (`close_explore_cta`).
- **Visual Palette**: Espresso `#1B110B`, Mineral Slate `#526B68`, Pigment Lime `#C5D65B`; clear numbered metadata tags.

### 8.4 Category D: Product Features
- **Objective**: Present artist-designed products and creative objects by explaining the idea, collaborative making, and material integrity.
- **Tone**: Tactile, premium, honest, contemplative (never a hard commercial pitch).
- **Recommended Sequence (4 to 6 slides)**:
  1. *Opening*: Product hero photograph showing scale and texture (`cover_full_image` or `content_product_feature`).
  2. *The Concept*: The artistic interpretation behind the object (`content_split`).
  3. *Process & Craft*: Macro photograph of materials and hand finishing (`content_image_text`).
  4. *In Context*: Object placed in a living domestic or studio environment (`content_full_width_image`).
  5. *Inquiry Closing*: Edition availability, materials note, and inquiry button (`close_product_cta`).
- **Visual Palette**: Neutral warm paper (`#F5F0E6`), subtle hairlines, generous breathing room.

### 8.5 Category E: Behind the Scenes
- **Objective**: Show the human and unpolished creative process behind collaborations, field trips, and studio experiments.
- **Tone**: Informal, authentic, energetic, laboratory-like.
- **Recommended Sequence (4 to 6 slides)**:
  1. *Opening*: Casual workshop photograph or blueprint question (`bold_typography_hook`).
  2. *Work in Progress*: Raw unpolished process photos with handwritten annotations (`Caveat` annotations).
  3. *Studio Memos*: Tactile yellow sticky notes highlighting breakthroughs or unexpected failures (`sticky_memo`).
  4. *Outcome / Prototype*: The emerging artwork or collaborative result (`content_image_text`).
  5. *Closing*: Next workshop invitation or community reflection (`close_workshop_cta`).
- **Visual Palette**: Klein Blueprint `#0A58F6` with grid lines, Canvas Yellow `#F3EFAE`, and casual marker accents.

### 8.6 Category F: Promotional & Enquiry Content
- **Objective**: Communicate open calls, exhibitions, masterclasses, and Sapgrain announcements clearly and effectively.
- **Tone**: Welcoming, direct, inspiring, actionable.
- **Recommended Sequence (3 to 5 slides)**:
  1. *Opening*: Main announcement headline with dates and location badge (`hook` or `cover_editorial_headline`).
  2. *The Opportunity*: What is being offered and the creative curriculum (`content_image_text`).
  3. *Who It Is For*: Participant criteria and key takeaways (`content_numbered`).
  4. *Clear Action*: Dates, venue, deadline, and high-contrast registration button (`close_workshop_cta`).
- **Visual Palette**: Electric Cobalt `#293BAE`, high-visibility pill buttons, clean legible lists.

---

## 9. READABILITY & SOCIAL MEDIA OPTIMIZATION

### 9.1 Mobile Feed Ergonomics
Carousels are consumed on smartphones at roughly 380px to 420px physical screen width.
- **Headline Scaling**: A 72px headline on a 1080px canvas renders at approximately 26pt on mobile—instantly readable while scrolling at thumb-speed.
- **Body Text Minimum**: Never set body prose below 22px on the 1080px canvas (equivalent to 8pt on mobile).
- **Touch Target Padding**: Action buttons must have at least 48px to 56px height on the 1080px canvas (`py-3.5` to `py-4`) to ensure a comfortable tap target.

### 9.2 The Pacing Rhythm
Avoid placing three dense text slides consecutively. The optimal rhythm alternates cognitive load:
$$\text{Hero Photo} \longrightarrow \text{Core Narrative} \longrightarrow \text{Bold Stat/Quote} \longrightarrow \text{Process/Artwork} \longrightarrow \text{Clear Action}$$

### 9.3 Scrim Quality Standards
- Avoid solid black bars behind text. Use exponential or multi-stop linear gradients (`rgba(14, 12, 10, 0.95)` to `transparent`) that dissolve smoothly into the imagery without harsh visual seams.

---

## 10. EXPORT STANDARDS

The studio maintains rigorous output standards across raster, vector, and archival formats:

| Format | Target Platform | Pixel Dimensions | Compression / Settings | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **PNG (Standard)** | Instagram / Threads | `1080 × 1350 px` | Lossless PNG (4:5 ratio) | Social feed posting |
| **PNG (Master 2x)**| Archival / High-DPI | `2160 × 2700 px` | 2x Device Pixel Ratio | High-resolution print / Retina |
| **ZIP Bundle** | Desktop Archiving | `1080 × 1350 px` | Numbered sequential files (`slide-01.png` to `slide-07.png`) | Batch social media upload |
| **PDF Document** | LinkedIn Carousels | 4:5 Vector Page Ratio | Multi-page clean vector PDF via `jsPDF` | Native LinkedIn document swipe |
| **JSON Project** | Studio Backup | Schema Compliant | Structured metadata + slide AST | Project re-import and archival |

### Export Validation Checklist
- [ ] Every slide measures exactly `1080 × 1350 px` (or `2160 × 2700 px` in master mode).
- [ ] No vital headline or CTA button violates the top 120px or bottom 160px safe zones.
- [ ] All text over photography passes the 4.5:1 contrast threshold with an active scrim.
- [ ] Slide sequence numbers and pagination dots are sequential with zero duplicates.
- [ ] All image focal points (`focalX`, `focalY`) are correctly rendered without distortion.
