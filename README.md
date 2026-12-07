# IMDX: India Mobility Data Exchange

Responsive, cinematic B2B and B2G landing page for **IMDX (India Mobility Data Exchange)**, built for **Tecmotiv Solutions Pvt. Ltd.** using HTML5, CSS3, Vanilla JavaScript, and locally bundled **GSAP + ScrollTrigger**.

## Preview

| Desktop (`1440px`) | Mobile (`390px`) |
| --- | --- |
| ![IMDX Desktop Hero](screenshots/desktop-1440.png) | ![IMDX Mobile Hero](screenshots/mobile-390.png) |

## Visual Direction & Typography

- **Design System**:
  - Deep Charcoal (`#121413`) & Obsidian (`#0C0E0D`) for cinematic framing, transitions, and navigation contrast
  - Graphite (`#1A1C1B`) & Industrial Green (`#25332C`) for architectural consoles and governance cards
  - Warm White (`#F6F6F2`), Crisp White (`#FFFFFF`), and Soft Grey (`#EAECE8`) for editorial reading clarity
  - Restrained Electric Lime (`#B7D83D`) reserved for active focus, CTAs, live indicators, and connector highlights
- **Typography**: `Plus Jakarta Sans` (light `300` + bold `700` display hierarchy), `Inter` (body copy), and `IBM Plex Mono` (architectural labels and technical specs).

## Key Sections & Interactive Features

1. **Full-Screen Video Hero (`#overview`)**:
   - Transparent fixed header smoothly transitioning to a solid header on scroll, plus scroll-spy navigation and responsive animated mobile drawer.
   - `1920x1080` muted, looping `playsinline` MP4 video stream (`assets/videos/imdx-hero-mobility.mp4`) layered beneath a dark scrim, with `assets/images/hero-mobility-factory.jpg` as poster and automatic static fallback when `prefers-reduced-motion: reduce` is enabled.
2. **About IMDX (`#about`)**:
   - Editorial split layout introducing owner-defined sovereignty, open standards, and approved connectors paired with transit infrastructure photography.
3. **India’s Mobility Ecosystem (`#ecosystem`)**:
   - Original India silhouette & corridor SVG hub connecting `7` conceptual stakeholder groups (**Automotive Manufacturers**, **Suppliers**, **Battery Ecosystem**, **Mobility Operators**, **Government & Public Organisations**, **Technology Partners**, **Urban Planners**) with animated flow lines and role cards (mouse-click outline-free while preserving keyboard `:focus-visible`).
4. **Featured Applications Carousel (`#applications`)**:
   - Interactive image-led showcase with previous/next buttons and tab pills for **Battery Passport** (with live countdown to the **18 February 2027** Regulation `(EU) 2023/1542` deadline), **Urban Planning**, and **Urban Transport Planning**.
5. **Connected Mobility Experience (`#connected-experience`)**:
   - Interactive hotspot canvas highlighting `4` architecture gates (**Verified Identity**, **Usage Rules Engine**, **Approved Connectors**, **Restricted Member Catalogue**).
6. **How IMDX Works (`#how-it-works`)**:
   - Sequential 4-stage onboarding pipeline (**01 Apply → 02 Verify → 03 Connect → 04 Exchange**) with animated progress track.
7. **Intelligence Layer (`#intelligence`)**:
   - 4-stage flow console visualising **Data Sources → IMDX Exchange → Intelligence → Decisions** across ERP/PLM, Telematics, EV Charging, and City Systems.
8. **Brand Transition (`#brand-transition`)**:
   - GSAP ScrollTrigger split-curtain aperture revealing the IMDX crest, spaced wordmark, and architectural EV plaza backdrop referencing Catena-X Association membership and World Trade Center networks.
9. **Trust, Governance & Core Benefits (`#benefits`)**:
   - Dedicated three-benefit layout (Trusted & Governed Sharing, Interoperability & Connected Systems, Data-Driven Collaboration) alongside five governance principles.
10. **Membership Scope & FAQ (`#membership`, `#faq`)**:
    - Tabbed Public vs. Members-Only Scope Explorer, 5-step membership overview, access policy modal (`members.tecmotivsolutions.com` notice, frontend only), and accessible FAQ accordion.
11. **Final CTA, Contact Validation & Footer (`#contact`)**:
    - Client-side form validation with dynamic CTA prefill (`data-prefill-interest`), direct Pune corporate details, and 5-column navigation footer.

## Animation Architecture (`GSAP 3 + ScrollTrigger`)

- Locally bundled in `js/vendor/` (`gsap.min.js` and `ScrollTrigger.min.js`) so animations work reliably offline without external CDN failures:
  - Staggered hero headline & CTA entrance
  - Scroll-scrubbed hero background parallax and split-curtain reveal
  - Scroll-triggered reveal transitions (`data-gs="reveal"`) and `clip-path` image masks (`data-gs="mask"`) with visibility safety guards
  - Full `prefers-reduced-motion: reduce` support

## Running Locally

Because the site uses standard static assets and locally bundled scripts, serve it from any HTTP server:

```bash
cd imdx-website-redesign
python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser.

## Project Structure

```text
imdx-website-redesign/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   └── vendor/
│       ├── gsap.min.js
│       └── ScrollTrigger.min.js
├── assets/
│   ├── icons/
│   │   ├── apple-touch-icon.png
│   │   ├── collaboration.svg
│   │   ├── favicon-32x32.png
│   │   ├── favicon.svg
│   │   ├── governance-lock.svg
│   │   ├── imdx-mark.svg
│   │   └── interoperability.svg
│   ├── images/
│   │   ├── app-battery-passport.jpg
│   │   ├── app-transport-planning.jpg
│   │   ├── app-urban-planning.jpg
│   │   ├── ecosystem-logistics.jpg
│   │   └── hero-mobility-factory.jpg
│   └── videos/
│       ├── imdx-hero-mobility.mp4
│       └── README-VIDEO-REQUIRED.md
├── screenshots/
│   ├── desktop-1440.png
│   ├── desktop-1440-full.png
│   ├── desktop-1280.png
│   ├── laptop-1024.png
│   ├── tablet-768.png
│   ├── mobile-430.png
│   ├── mobile-390.png
│   ├── mobile-390-full.png
│   └── mobile-360.png
├── package.json
├── .gitignore
└── README.md
```

## Responsive Testing & Browser Verification

Verified across `1440px`, `1280px`, `1024px`, `768px`, `430px`, `390px`, and `360px` viewports in headless Chrome with zero horizontal overflow, verified asset loading, active MP4 video streaming, and interactive control checks. Full desktop and mobile captures are stored in `screenshots/`.

## Attribution

**Tecmotiv Solutions Pvt. Ltd.**  
Level 5, Symbyont Smart Spaces, Tech Park One, Yerawada, Pune 411 006, India  
CIN: `U74909PN2023PTC22209` · `info@tecmotivsolutions.com` · [www.tecmotivsolutions.com](https://www.tecmotivsolutions.com)
