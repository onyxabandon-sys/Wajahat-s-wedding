# Rose gold wedding invitation

The home page opens the original rose gold gate animation directly. The invitation includes the two family celebrations, a three-clue date reveal, a palace-backed event card with all four programme times, a countdown to 6 January 2027 at 8 PM Pakistan time, a Google Maps preview and directions link, phone contacts, and an interactive closing dua.

The existing `/invitation/[slug]` links open this same invitation. There is no template chooser. Music starts muted and can be enabled with the music control. Reduced motion preferences pause the video and remove decorative movement. Guests can also open the event date without solving the puzzle.

Typography uses Bodoni Moda for display headings and Lora for reading text. The family section has a seamless, muted palace video background derived from the original rose gold film. It pauses outside the viewport, when the tab is hidden, or when reduced motion is enabled, and has a manual pause control.

Interface and decorative icons use Lucide SVGs with consistent stroke widths. Playback controls, directions, contact calls, puzzle seals, and the closing dua use icons with accessible control labels.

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
