# Rose gold wedding invitation

The home page opens the original rose gold gate animation directly. The invitation includes the two family celebrations, a palace-backed event card with all four programme times, a countdown to 6 January 2027 at 8 PM Pakistan time, a Google Maps preview and directions link, phone contacts, and an interactive closing dua.

The existing `/invitation/[slug]` links open this same invitation. There is no template chooser. The opening animation plays automatically and silently. Reduced motion preferences pause the video and remove decorative movement. The date, programme, and countdown are visible directly without any puzzle.

Typography uses Pinyon Script for flowing calligraphy on names and main headings, Bodoni Moda for formal display text and the date, and Lora for readable details. The family section has a seamless, muted palace video background derived from the original rose gold film. It pauses outside the viewport, when the tab is hidden, or when reduced motion is enabled.

Interface and decorative icons use Lucide SVGs with consistent stroke widths. Directions, contact calls, decorative details, and the closing dua use consistent icons with accessible control labels.

## Local development

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open http://127.0.0.1:3000. In development, `/?data=worst` previews longer family names. This preview is disabled in production.

## Checks

```sh
npm run build
npm run lint
```

The invitation is implemented in `src/components/WeddingInvitation.tsx`, with styles in `src/app/globals.css`. The original video is `public/rose-gold-blush.mp4`; `public/rose-gold-event.png` is a still extracted from that video for the event card and fallback image. Google Maps requires an internet connection; the directions link opens Google Maps separately.
