# Sabrina Islam — Portfolio

A premium, dark-themed software engineer portfolio built with vanilla HTML, Tailwind CSS, and Three.js.

## Tech Stack

- **HTML5** — semantic structure
- **Tailwind CSS** (Play CDN) — utility-first styling with custom design tokens
- **Three.js** — interactive 3D particle system in the hero section
- **AOS** — scroll animations
- **Typed.js** — typewriter effect
- **Font Awesome 6** — brand icons
- **Google Fonts** — Space Grotesk, Inter, Geist Mono

## Project Structure

```
portfolio/
├── index.html                    # main entry point
├── assets/
│   ├── css/
│   │   ├── style.css             # custom styles (glass cards, animations, scrollbar)
│   │   └── tailwind-config.js    # Tailwind design tokens (colors, spacing, fonts)
│   ├── js/
│   │   ├── main.js               # preloader, AOS init, Typed.js, scroll effects, theme toggle
│   │   ├── three-particles.js    # Three.js particle system with mouse attraction
│   │   └── interactions.js       # mouse cursor glow + 3D card tilt
│   └── images/                   # local copies of all images
│       ├── logo.png
│       ├── headshot.jpg
│       ├── project-{1,2,3}.jpg
│       └── blog-{1,2,3}.jpg
└── README.md
```

## Features

| Feature | Details |
|---|---|
| **Dark / Light theme** | Toggle with localStorage persistence |
| **Smooth scroll** | Vanilla JS `scrollIntoView` with nav offset |
| **3D particles** | 1500 floating particles that flow toward the cursor |
| **Cursor glow** | Soft radial gradient follows mouse in hero section |
| **Card tilt** | Glass cards tilt up to 12° toward cursor on hover |
| **Scroll animations** | AOS library — fade, zoom, slide on scroll |
| **Typewriter** | Typed.js cycling through roles |
| **Responsive** | Mobile-first with Tailwind breakpoints |
| **Preloader** | Animated SVG logo with fade-out |

## Sections

- Hero — with particle background, typewriter, and CTA buttons
- About — bio + stats (years, projects, clients)
- Skills — frontend, backend, tools with animated progress bars
- Experience — timeline with two work entries
- Projects — featured work grid with hover overlay
- Education & Certifications
- Testimonials — horizontal scrollable cards
- Blog — article preview cards
- Contact — form with floating labels
- Footer — quick links, social icons, back-to-top

## Getting Started

Open `index.html` in any modern browser (no build step required).

```
open index.html
```

## Color System

Uses Material Design 3-inspired color roles defined as CSS custom properties. All colors switch between light and dark themes via the `.dark` class on `<html>`.

## License

MIT
